import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema()
export class User {
  @Prop()
  name: string;

  @Prop()
  email: string;

  @Prop()
  role: string;     

  @Prop()
  about: string;

  @Prop()
  skills: string;

  @Prop()
  linkedin: string; 

  @Prop()
  project1Title: string; 
  @Prop()
  project1Desc: string;  

  @Prop()
  project2Title: string; 
  @Prop()
  project2Desc: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
