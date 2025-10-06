require('reflect-metadata');
const { DB } = require('./db');
const bcrypt = require('bcrypt');
async function seed(){
  await DB.initialize();
  const userRepo = DB.getRepository('User');
  const roleRepo = DB.getRepository('Role');
  const roles = ['leader','officer','medic','user'];
  for (let r of roles){
    let ex = await roleRepo.findOneBy({ name: r });
    if (!ex) await roleRepo.save(roleRepo.create({ name: r, description: r }));
  }
  const adminName = process.env.SEED_ADMIN_USER || 'admin';
  const adminPass = process.env.SEED_ADMIN_PASS || 'Admin123!';
  let admin = await userRepo.findOneBy({ username: adminName });
  if (!admin){
    const hash = await bcrypt.hash(adminPass, 12);
    admin = userRepo.create({ username: adminName, password_hash: hash, full_name: 'Server Admin' });
    await userRepo.save(admin);
    console.log('Admin created:', adminName, 'Password:', adminPass);
  } else {
    console.log('Admin exists:', adminName);
  }
  process.exit(0);
}
seed().catch(e=>{ console.error(e); process.exit(1); });
