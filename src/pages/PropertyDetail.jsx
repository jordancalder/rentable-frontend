import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../lib/api';
import Layout from '../components/Layout';
import Loading from '../components/Loading';
import Error from '../components/Error';

function PropertyDetail() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const response = await api.get(`/properties/${id}`);
        setProperty(response.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to load property');
        setLoading(false);
      }
    };

    fetchProperty();
  }, [id]);

  if (loading) {
    return <Loading message="Loading property..." />;
  }

  if (error || !property) {
    return (
      <Error
        message={error || 'Property not found'}
        showBackLink={true}
      />
    );
  }

  return (
    <Layout maxWidth="max-w-4xl">
      <Link
        to="/"
        className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6"
      >
        <svg
          className="w-5 h-5 mr-2"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
        Back to Properties
      </Link>

      <div className="bg-white rounded-lg shadow-md p-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">
          {property.name}
        </h1>

        <div className="space-y-4 text-gray-700">
          <div>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">Address</h2>
            <p className="text-gray-600">{property.address}</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">Year Built</h2>
            <p className="text-gray-600">{property.year_built}</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">Website</h2>
            <a
              href={property.website_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 underline inline-flex items-center"
            >
              {property.website_url}
              <svg
                className="w-4 h-4 ml-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          </div>

          {property.units && property.units.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold text-gray-800 mb-2">Units</h2>
              <div className="space-y-2">
                {property.units.map((unit) => (
                  <Link
                    key={unit.id}
                    to={`/properties/${property.id}/units/${unit.id}`}
                    className="block text-blue-600 hover:text-blue-800 underline"
                  >
                    Unit {unit.unit_name}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}

export default PropertyDetail;
