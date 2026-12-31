module.exports = function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  return res.status(200).json({
    googleClientId: process.env.GOOGLE_CLIENT_ID || ''
  });
};
