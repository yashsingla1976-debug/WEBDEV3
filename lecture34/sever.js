const jwt = require("jsonwebtoken")

const data ={
    _id:"45fg45t87wfsgw4h54hrvf"
}

const token = jwt.sign(data, "thisismynewcourse", {expiresIn: "10d"} )  
    console.log(token)   

    const decoded = jwt.verify(token, "thisismynewcourse")
    console.log(decoded)

