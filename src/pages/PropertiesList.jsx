import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../lib/api';
import Layout from '../components/Layout';
import Loading from '../components/Loading';
import Error from '../components/Error';

function PropertiesList() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const response = await api.get('/properties');
        setProperties(response.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to load properties');
        setLoading(false);
      }
    };

    fetchProperties();
  }, []);

  if (loading) {
    return <Loading message="Loading properties..." />;
  }

  if (error) {
    return <Error message={error} />;
  }

  return (
    <Layout>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Properties</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {properties.map((property) => (
          <div
            key={property.id}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
          >
            <Link
              to={`/properties/${property.id}`}
              className="block"
            >
              <h2 className="text-xl font-semibold text-gray-800 mb-3">
                {property.name}
              </h2>
              <div className="space-y-2 text-gray-600">
                <p className="flex items-start">
                  <span className="font-medium mr-2">Address:</span>
                  <span>{property.address}</span>
                </p>
                <p>
                  <span className="font-medium mr-2">Year Built:</span>
                  <span>{property.year_built}</span>
                </p>
                {property.units && property.units.length > 0 && (
                  <p>
                    <span className="font-medium mr-2">Units:</span>
                    <span>{property.units.length}</span>
                  </p>
                )}
              </div>
            </Link>
            <p className="mt-2 text-gray-600">
              <span className="font-medium mr-2">Website:</span>
              <a
                href={property.website_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 underline"
              >
                Visit Website
              </a>
            </p>
          </div>
        ))}
      </div>
    </Layout>
  );
}

export default PropertiesList;
