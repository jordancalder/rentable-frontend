import { Link } from 'react-router-dom';

function Error({ message, showBackLink = false, backLinkText = 'Back to Properties', backLinkTo = '/' }) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="text-xl text-red-600 mb-4">{message}</div>
        {showBackLink && (
          <Link to={backLinkTo} className="text-blue-600 hover:text-blue-800 underline">
            {backLinkText}
          </Link>
        )}
      </div>
    </div>
  );
}

export default Error;

