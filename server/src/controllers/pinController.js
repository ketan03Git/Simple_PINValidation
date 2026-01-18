export const setupPin = (req, res) => {
  const { pin } = req.body;

  do {
    if (!pin || pin.length !== 4) {
      return res.status(400).json({
        message: "Invalid PIN. Please enter exactly 4 digits."
      });
    }
  } while (pin.length !== 4);

  res.json({ message: "PIN Setup Successful." });
};

