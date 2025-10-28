import bcrypt from 'bcrypt';

const pwd='1234';

async function hashPwd() {
  try {
    let hash= await bcrypt.hash(pwd,12);
    console.log(hash);
  } catch (error) {
    console.log(error);
  }
}

async function verify(){
  let hash ='$2b$12$H6lAg7al8Pe0lPjFdGr6Ounf4zs5abaRPpyo5P6MdAD8RJsJ7XuvO';
  const result=await bcrypt.compare(pwd,hash);
  console.log(result);
}
verify();

//hashPwd()