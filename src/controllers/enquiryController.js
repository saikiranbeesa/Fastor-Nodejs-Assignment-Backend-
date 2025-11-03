const { Enquiry } = require('../models');

// Submit public enquiry (no auth required)
const submitEnquiry = async (req, res) => {
  try {
    const { name, email, courseInterest } = req.body;

    const enquiry = await Enquiry.create({
      name,
      email,
      courseInterest,
      claimed: false
    });

    res.status(201).json(enquiry);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get all unclaimed enquiries (public)
const getUnclaimed = async (req, res) => {
  try {
    const enquiries = await Enquiry.findAll({
      where: {
        claimed: false
      }
    });

    res.json(enquiries);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get claimed enquiries for logged-in employee
const getClaimedByEmployee = async (req, res) => {
  try {
    const enquiries = await Enquiry.findAll({
      where: {
        claimed: true,
        counselorId: req.employee.id
      }
    });

    res.json(enquiries);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Claim an enquiry
const claimEnquiry = async (req, res) => {
  try {
    const enquiry = await Enquiry.findByPk(req.params.id);

    if (!enquiry) {
      return res.status(404).json({ message: 'Enquiry not found' });
    }

    if (enquiry.claimed) {
      return res.status(409).json({ message: 'Enquiry already claimed' });
    }

    // Update enquiry
    enquiry.claimed = true;
    enquiry.counselorId = req.employee.id;
    await enquiry.save();

    res.json(enquiry);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  submitEnquiry,
  getUnclaimed,
  getClaimedByEmployee,
  claimEnquiry
};