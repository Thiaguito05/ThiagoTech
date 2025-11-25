const { News } = require('../models');
const cloudinary = require('../config/cloudinary');

const streamUpload = (buffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'thiagotech_novedades' },
      (error, result) => {
        if (result) resolve(result);
        else reject(error);
      }
    );
    stream.end(buffer);
  });
};

exports.createNews = async (req, res) => {
  try {
    const { title, content } = req.body;
    let image_url = null;
    let image_public_id = null;

    if (req.file) {
      const result = await streamUpload(req.file.buffer);
      image_url = result.secure_url;
      image_public_id = result.public_id;
    }

    const news = await News.create({ title, content, image_url, image_public_id });
    return res.json(news);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'error crear novedad' });
  }
};

exports.getAll = async (req, res) => {
  try {
    const list = await News.findAll({ order: [['date','DESC']] });
    return res.json(list);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'error servidor' });
  }
};

exports.getOne = async (req, res) => {
  try {
    const item = await News.findByPk(req.params.id);
    if (!item) return res.status(404).json({ message: 'no encontrado' });
    return res.json(item);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'error servidor' });
  }
};

exports.update = async (req, res) => {
  try {
    const item = await News.findByPk(req.params.id);
    if (!item) return res.status(404).json({ message: 'no encontrado' });

    const { title, content } = req.body;

    if (req.file) {
      if (item.image_public_id) {
        try { await cloudinary.uploader.destroy(item.image_public_id); } catch(e){console.warn(e)}
      }
      const result = await streamUpload(req.file.buffer);
      item.image_url = result.secure_url;
      item.image_public_id = result.public_id;
    }

    item.title = title || item.title;
    item.content = content || item.content;
    await item.save();

    return res.json(item);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'error actualizar' });
  }
};

exports.remove = async (req, res) => {
  try {
    const item = await News.findByPk(req.params.id);
    if (!item) return res.status(404).json({ message: 'no encontrado' });

    if (item.image_public_id) {
      try { await cloudinary.uploader.destroy(item.image_public_id); } catch(e){console.warn(e)}
    }
    await item.destroy();
    return res.json({ message: 'eliminado' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'error eliminar' });
  }
};
