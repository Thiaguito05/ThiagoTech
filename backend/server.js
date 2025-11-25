const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { sequelize, User } = require('./models');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./routes/auth'));
app.use('/api/news', require('./routes/news'));
app.use('/api/contact', require('./routes/contact'));

app.get('/', (req, res) => res.send('ThiagoTech API corriendo'));

const PORT = process.env.PORT || 5000;
(async () => {
  try {
    await sequelize.authenticate();
    console.log('DB conectada');
    await sequelize.sync({ alter: true });
    const admin = await User.findOne({ where: { username: 'admin' }});
    const bcrypt = require('bcryptjs');
    if (!admin) {
      const salt = await bcrypt.genSalt(10);
      const hash = await bcrypt.hash('admin123', salt);
      await User.create({ username: 'admin', password: hash, role: 'admin' });
      console.log('Usuario admin creado: admin / admin123');
    }
    app.listen(PORT, () => console.log(`Server ${PORT}`));
  } catch (err) {
    console.error('Error arrancando servidor', err);
  }
})();
