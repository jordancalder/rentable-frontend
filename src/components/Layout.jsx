function Layout({ children, maxWidth = 'max-w-7xl' }) {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className={`${maxWidth} mx-auto px-4 sm:px-6 lg:px-8`}>
        {children}
      </div>
    </div>
  );
}

export default Layout;

