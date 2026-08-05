const Mser=require('../models/User')
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')
const SECRET_KEY = process.env.JWT_SECRET || process.env.JWD_KEY || "silambu";
    const register = async(req,res) => {
    try {
        const username = String(req.body.username || '').trim();
        const password = String(req.body.password || '');
        const role = req.body.role === 'admin' ? 'admin' : 'staff';

        if (username.length < 3) {
            return res.status(400).json({ message: "Username must contain at least 3 characters" });
        }
        if (password.length < 6) {
            return res.status(400).json({ message: "Password must contain at least 6 characters" });
        }

        const dublicateUser = await Mser.findOne({username})

        if(dublicateUser){
            return res.status(409).json({message: "Username already exists"})
        }

        const hashpwd = await bcrypt.hash(password,10);
         const use = new Mser({username:username, password:hashpwd,role:role});
         const u = await use.save()

        return res.status(201).json({message : "Account created successfully", data: { id: u._id, username: u.username, role: u.role } })

    } catch(err){
        return res.status(500).json({ message: err.message || "Registration failed" })
    }
    
}
const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await Mser.findOne({ username });
    if (!user) {
      return res.status(401).json({ message: "Invalid username" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password" });
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role
      },
      SECRET_KEY,
      { expiresIn: "1h" }
    );

    res.json({
      msg: "Login successfully",
      token,
      role: user.role
    });

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

module.exports={login,register}
