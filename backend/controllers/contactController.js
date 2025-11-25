const { Contact } = require('../models');

exports.createContact = async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ message: 'faltan datos' });
    }

    const c = await Contact.create({ name, email, message });
    return res.json({
      message: 'gracias, recibimos tu mensaje',
      contact: c
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'error servidor' });
  }
};

exports.getAll = async (req, res) => {
  try {
    const list = await Contact.findAll({
      order: [['createdAt', 'DESC']]
    });

    return res.json(list);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'error servidor' });
  }
};

