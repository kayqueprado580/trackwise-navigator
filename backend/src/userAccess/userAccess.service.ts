import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';

import { PrismaService } from '@/lib/prisma.service';
import { UserAccessDTO } from './dto/access.dto';
import { UserAccess } from './entities/access.entity';

@Injectable()
export class UserAccessService {
	constructor(private prisma: PrismaService) { }

	async findAll() {
		return await this.prisma.user.findMany({})
	}

	async findOne(id: number) {

		return await this.prisma.user.findUnique({
			where: {
				id,
			}
		})
	}

	async create(userDTO: UserAccessDTO): Promise<UserAccess> {

		const data: Prisma.UserAccessCreateInput = {
			...userDTO
		}

		const createdUser = await this.prisma.user.create({ data })

		return {
			...createdUser,
			password: undefined,
		}
	}

	async update(id: number, userDTO: UserAccessDTO): Promise<UserAccess> {
	
		const data: Prisma.UserAccessUpdateInput = {
			...userDTO
		}

		const updatedUser = await this.prisma.user.update({
			data,
			where:
			{
				id,
			}
		})

		return {
			...updatedUser,
			password: undefined,
		}
	}

	async remove(id: number) {
		return await this.prisma.user.delete({
			where: {
				id,
			}
		})
	}



}