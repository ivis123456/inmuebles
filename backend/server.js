const express = require('express');
const path = require('path');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Servir archivos estáticos desde la carpeta raíz (donde está index.html)
app.use(express.static(path.join(__dirname, '..')));

// Ruta para obtener propiedades desde Tokko
app.get('/api/properties', async (req, res) => {
  try {
    const response = await axios.get('https://api.tokkobroker.com/api/v1/properties', {
      headers: {
        'Authorization': `Bearer ${process.env.TOKKO_API_KEY}`
      }
    });

    // Mapeo según la estructura real de Tokko (ajusta si es diferente)
    // Suponiendo que response.data.results es un array de propiedades
    const properties = (response.data.results || []).map(prop => ({
      id: prop.id,
      title: prop.title,
      location: `${prop.address || ''}, ${prop.city || ''}`.trim() || 'Ubicación no especificada',
      price: prop.price,
      bedrooms: prop.bedrooms || 0,
      bathrooms: prop.bathrooms || 0,
      area: prop.area || 0,
      operation_type: prop.operation_type === 'sale' ? 'Venta' : 'Renta',
      cover_image: prop.main_photo || prop.images?.[0] || 'https://via.placeholder.com/400x300',
      has_virtual_tour: !!prop.virtual_tour_url
    }));

    res.json(properties);
  } catch (error) {
    console.error('Error al conectar con Tokko:', error.response?.data || error.message);
    res.status(500).json({ error: 'Error al obtener propiedades' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
});