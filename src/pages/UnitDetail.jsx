import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../lib/api';
import Layout from '../components/Layout';
import Loading from '../components/Loading';
import Error from '../components/Error';

function UnitDetail() {
  const { propertyId, unitId } = useParams();
  const [unit, setUnit] = useState(null);
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [unitResponse, propertyResponse] = await Promise.all([
          api.get(`/properties/${propertyId}/units/${unitId}`),
          api.get(`/properties/${propertyId}`)
        ]);
        setUnit(unitResponse.data);
        setProperty(propertyResponse.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to load unit');
        setLoading(false);
      }
    };

    if (propertyId && unitId) {
      fetchData();
    }
  }, [propertyId, unitId]);

  if (loading) {
    return <Loading message="Loading unit..." />;
  }

  if (error || !unit || !property) {
    return (
      <Error
        message={error || 'Unit not found'}
        showBackLink={true}
        backLinkTo={`/properties/${propertyId}`}
        backLinkText="Back to Property"
      />
    );
  }

  return (
    <Layout maxWidth="max-w-4xl">
      <Link
        to={`/properties/${propertyId}`}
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
        Back to {property.name}
      </Link>

      <div className="bg-white rounded-lg shadow-md p-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">
          Unit {unit.unit_name}
        </h1>
        <p className="text-lg text-gray-600 mb-6">{property.name}</p>

        <div className="space-y-4 text-gray-700">
          <div>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">Bedrooms</h2>
            <p className="text-gray-600">{unit.bedroom_count}</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">Bathrooms</h2>
            <p className="text-gray-600">{unit.bathroom_count}</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">Size</h2>
            <p className="text-gray-600">{unit.unit_size} sq ft</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default UnitDetail;

