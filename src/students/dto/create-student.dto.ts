// students/dto/create-student.dto.ts
import {
  IsString,
  IsEmail,
  IsNotEmpty,
  Length,
  Matches,
} from 'class-validator';

class CreateStudentDto {
  @IsString()
  @IsNotEmpty({ message: 'Full name is required' })
  @Length(2, 50, { message: 'Name must be between 2 and 50 characters' })
  name: string;

  @IsEmail({}, { message: 'Please provide a valid email address' })
  @IsNotEmpty()
  // Regex to ensure it's an institutional email ending in .edu (or customize for your target universities)
  @Matches(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.edu$/, {
    message:
      'Registration is restricted to valid university (.edu) email addresses',
  })
  email: string;
}

export default CreateStudentDto;
