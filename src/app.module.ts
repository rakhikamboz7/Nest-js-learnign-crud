import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { StudentsModule } from './students/students.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://127.0.0.1:27017/studentdb'), // Ensure MongoDB is running locally
    StudentsModule, // Import student module
  ],
})
export class AppModule {}
