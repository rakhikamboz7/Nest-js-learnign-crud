import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { Student, StudentDocument } from './students.schema';

@Injectable()
export class StudentsService {
  constructor(
    @InjectModel(Student.name) private studentModel: Model<StudentDocument>,
  ) {}

  // Create new student
  async create(studentData: Partial<Student>): Promise<Student> {
    const newStudent = new this.studentModel(studentData);
    return newStudent.save();
  }

  // Get all students
  async findAll(): Promise<Student[]> {
    return this.studentModel.find().exec();
  }

  // Get one student by ID
  async findOne(id: string): Promise<Student | null> {
    return this.studentModel.findById(id).exec();
  }

  // Update student
  async update(id: string, data: Partial<Student>): Promise<Student | null> {
    return this.studentModel.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  // Delete student
  async delete(id: string): Promise<Student | null> {
    return this.studentModel.findByIdAndDelete(id).exec();
  }
}
