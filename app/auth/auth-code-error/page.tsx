export default function AuthErrorPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 text-center">
        <div>
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">Authentication Error</h2>
          <p className="mt-2 text-sm text-gray-600">
            There was an error authenticating your account. Please try again or contact support if the problem persists.
          </p>
        </div>
        <div>
          <a
            href="/login"
            className="inline-block px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary hover:bg-[#0d8a40]"
          >
            Back to Login
          </a>
        </div>
      </div>
    </div>
  );
}
