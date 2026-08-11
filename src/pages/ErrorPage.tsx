import { isRouteErrorResponse, Link, useRouteError } from "react-router-dom";

export default function ErrorPage() {
  const error = useRouteError();
  let status = 500;
  let message = "Internal Server Error";

  if (isRouteErrorResponse(error)) {
    status = error.status;
    message = error.statusText || message;
  } else if (error instanceof Error) {
    message = error.message;
  }
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-gray-800">
      <h1 className="text-9xl font-bold text-primary">{status}</h1>
      <p className="mt-4 text-xl">
        {status === 404
          ? "The page you're looking for doesn't exist."
          : "Something went wrong."}
      </p>
      <p>{message}</p>
      <button className="mt-6 px-6 py-2 bg-primary text-white rounded hover:bg-primary-hover">
        <Link to="/">Return Home</Link>
      </button>
    </div>
  );
}
