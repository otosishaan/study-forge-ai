
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function POST(request: NextRequest) {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const publishableKey =
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    const serviceRoleKey =
      process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !publishableKey || !serviceRoleKey) {
      return NextResponse.json(
        { error: 'Server configuration is incomplete.' },
        { status: 500 }
      );
    }

    // Verify the authorization header.
    const authorization = request.headers.get('authorization');

    if (!authorization?.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'You must be signed in.' },
        { status: 401 }
      );
    }

    const accessToken = authorization.substring(7).trim();

    if (!accessToken) {
      return NextResponse.json(
        { error: 'Your session is invalid. Please sign in again.' },
        { status: 401 }
      );
    }

    // Read and validate the request body.
    let body: { password?: unknown };

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: 'Invalid request. Please try again.' },
        { status: 400 }
      );
    }

    const password = body?.password;

    if (typeof password !== 'string' || password.length === 0) {
      return NextResponse.json(
        { error: 'Please enter your password to continue.' },
        { status: 400 }
      );
    }

    // Verify the current session.
    const userClient = createClient(
      supabaseUrl,
      publishableKey,
      {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
      }
    );

    const {
      data: { user },
      error: userError,
    } = await userClient.auth.getUser(accessToken);

    if (userError || !user || !user.email) {
      return NextResponse.json(
        { error: 'Your session is invalid. Please sign in again.' },
        { status: 401 }
      );
    }

    // Verify the password independently.
    const passwordClient = createClient(
      supabaseUrl,
      publishableKey,
      {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
      }
    );

    const { error: passwordError } =
      await passwordClient.auth.signInWithPassword({
        email: user.email,
        password,
      });

    if (passwordError) {
      return NextResponse.json(
        { error: 'Incorrect password. Please try again.' },
        { status: 403 }
      );
    }

    // Administrative client. The service-role key stays server-side.
    const adminClient = createClient(
      supabaseUrl,
      serviceRoleKey,
      {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
      }
    );

    // Find this user's uploaded files.
    const { data: resources, error: resourcesError } =
      await adminClient
        .from('resources')
        .select('storage_path')
        .eq('user_id', user.id);

    if (resourcesError) {
      console.error('Resource lookup failed:', resourcesError);

      return NextResponse.json(
        { error: 'Could not prepare your account for deletion.' },
        { status: 500 }
      );
    }

    const filePaths = (resources ?? []).map(
      (resource) => resource.storage_path
    );

    // Ensure every file path belongs to this user.
    const belongsToUser = filePaths.every(
      (path) =>
        typeof path === 'string' &&
        path.startsWith(`${user.id}/`)
    );

    if (!belongsToUser) {
      console.error(
        'Invalid resource path found for user:',
        user.id
      );

      return NextResponse.json(
        { error: 'Account files could not be safely verified.' },
        { status: 500 }
      );
    }

    // Remove uploaded files before deleting the account.
    // If this fails, the account remains available for a retry.
    if (filePaths.length > 0) {
      const { error: storageError } =
        await adminClient.storage
          .from('resources')
          .remove(filePaths);

      if (storageError) {
        console.error(
          'Storage cleanup failed:',
          user.id,
          storageError
        );

        return NextResponse.json(
          {
            error:
              'Could not remove your uploaded files. Your account has not been deleted. Please try again.',
          },
          { status: 500 }
        );
      }
    }

    // Delete the Auth account.
    // Associated database rows are removed through ON DELETE CASCADE.
    const { error: deleteError } =
      await adminClient.auth.admin.deleteUser(user.id);

    if (deleteError) {
      console.error('Account deletion failed:', deleteError);

      return NextResponse.json(
        {
          error:
            'Your uploaded files were removed, but account deletion failed. Please contact support before retrying.',
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message:
        'Your account and associated data have been deleted.',
    });
  } catch (error) {
    console.error('Account deletion error:', error);

    return NextResponse.json(
      { error: 'An unexpected error occurred.' },
      { status: 500 }
    );
  }
}
