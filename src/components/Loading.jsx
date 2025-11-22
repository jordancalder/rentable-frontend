function Loading({ message = 'Loading...' }) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-xl text-gray-600">{message}</div>
    </div>
  );
}

export default Loading;

