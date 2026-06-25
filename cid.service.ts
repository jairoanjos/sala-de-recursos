import { Inject, Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Cid } from './cid.entity';

@Injectable()
export class CidService {
  constructor(
    @Inject('CID_REPOSITORY')
    private cidRepository: Repository<Cid>,
  ) {}

  async findAll(): Promise<Cid[]> {
    return this.cidRepository.find();
  }

  async create(cid: Partial<Cid>) {
    return this.cidRepository.save(cid);
  }

  async findOne(id: number) {
    return this.cidRepository.findOneBy({ id });
  }

  async remove(id: number) {
    return this.cidRepository.delete(id);
  }
}