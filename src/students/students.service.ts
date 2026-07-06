import { Injectable } from '@nestjs/common';
import CreateStudentDto from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';

@Injectable()
export class StudentsService {
  private _createStudentDto: CreateStudentDto;
  private _updateStudentDto: UpdateStudentDto;

  create(createStudentDto: CreateStudentDto) {
    this._createStudentDto = createStudentDto;
    return 'This action adds a new student';
  }

  findAll() {
    return `This action returns all students`;
  }

  findOne(id: number) {
    return `This action returns a #${id} student`;
  }

  update(id: number, updateStudentDto: UpdateStudentDto) {
    this._updateStudentDto = updateStudentDto;
    return `This action updates a #${id} student`;
  }

  remove(id: number) {
    return `This action removes a #${id} student`;
  }
}
