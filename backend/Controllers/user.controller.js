const userModel = require("../models/user.model");
const userService = require("../services/user.service");
const {validationResult} = require("express-validator");
const BlacklistToken = require("../models/blacklistToken.model");



module.exports.registerUser = async (req, res) => {
        const errors = validationResult(req);
        if(!errors.isEmpty()) {
            const first = errors.array()[0];
            console.warn('Validation failed for register:', errors.array());
            return res.status(400).json({ message: first.msg, errors: errors.array() });
        }
            try {
      
            const { username ,email, password} = req.body;

            const isUserAlready = await userModel.findOne({ email });
            if(isUserAlready) {
                 return res.status(400).json({ message: 'User is already exist '});
            }


            const hashedPassword = await userModel.hashPassword(password);
              const user = await userService.createUser({
                 username: username,
                 email,
                 password: hashedPassword,
              });
              const token = user.generateAuthToken();
              res.status(201).json({ user, token });

      }catch (err){
            console.error(err);
            if(err.code === 11000) {
                return res.status(400).json({ error: 'Email already registered' });
            }
            res.status(500).json({ error: err.message });
      }
        
}

module.exports.loginUser = async (req, res) => {
const errors = validationResult(req);
    if(!errors.isEmpty()) {
        const first = errors.array()[0];
        console.warn('Validation failed for login:', errors.array());
        return res.status(400).json({ message: first.msg, errors: errors.array() });
    }

   try {
    let { email, password} = req.body
   
    const user = await userModel.findOne({
        email,
    }).select("password")

     if(!user) {
        return res.status(400).json({ error: 'Invalid email or password' });
     }

     const isMatch = await user.comparePassword(password);
     if(!isMatch) {
        return res.status(400).json({ error: 'Invalid email or password' });
     }

     const token = user.generateAuthToken()

     res.status(200).json({token, user})

   }catch(err) {
    console.error(err);
    res.status(500).json({ error: err.message });
   }
}


module.exports.getUserProfile = async (req, res) => {
   res.status(200).json(req.user );

}




module.exports.userlogout = async (req, res) => {
    try {
        // Clear cookie if present
        if (req.cookies && req.cookies.token) {
            res.clearCookie('token');
        }

        // Get token from cookie or Authorization header
        let token = req.cookies?.token || req.headers.authorization?.split(" ")[1];

        if (!token) {
            return res.status(400).json({ message: 'No token provided for logout' });
        }

        // Normalize bearer prefix
        if (typeof token === 'string' && token.toLowerCase().startsWith('bearer ')) {
            token = token.slice(7).trim();
        }

        // Save to blacklist with TTL (model has TTL index)
        await BlacklistToken.create({ token });

        return res.status(200).json({ message: 'Logged out' });
    } catch (err) {
        console.error('Logout error:', err);
        return res.status(500).json({ error: 'Logout failed' });
    }
}





 



