import { PrismaClient } from '@prisma/client'
import {
  administratorProfile,
  basicProfile,
  driverProfile,
  guestProfile,
  managerProfile,
  operatorProfile,
  supremeProfile
} from './reference_access'

const prisma = new PrismaClient()

async function main() {
  await prisma.userAccess.create({
    data: {
      name: 'supreme',
      access: supremeProfile.toString()
    }
  })

  await prisma.userAccess.create({
    data: {
      name: 'administrator',
      access: administratorProfile.toString()
    }
  })

  await prisma.userAccess.create({
    data: {
      name: 'manager',
      access: managerProfile.toString()
    }
  })

  await prisma.userAccess.create({
    data: {
      name: 'operator',
      access: operatorProfile.toString()
    }
  })

  await prisma.userAccess.create({
    data: {
      name: 'driver',
      access: driverProfile.toString()
    }
  })

  await prisma.userAccess.create({
    data: {
      name: 'basic user',
      access: basicProfile.toString()
    }
  })

  await prisma.userAccess.create({
    data: {
      name: 'guest',
      access: guestProfile.toString()
    }
  })



}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })