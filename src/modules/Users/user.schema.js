import {z, ZodError} from "zod";
import {extractValidationData} from '../../common/utils/extractErrorData.js'

const registerUserSchema = z.object({
    name: z.string().min(3).max(20),
    lastname: z.string().min(3).max(20),
    email: z.string().email({message: 'invalid type from example@example.com'}),
    username: z.string().min(6).max(15),
    password: z.string()
    .min(8, {message: 'Mínimo 8 carácteres'})
    .max(16, {message: 'Máximo 16 carácteres'})
})

export const validateRegister = (data) => {
  const result = registerUserSchema.safeParse(data)

  const{
    hasError,
    errorMessages,
    data: userData
  } = extractValidationData(result)

  return{
    hasError,
    errorMessages,
    userData
  }
}

export const validateUpdate = (data) => {
  const result = registerUserSchema.partial().safeParse(data)

  const{
    hasError,
    errorMessages,
    data: userData
  } = extractValidationData(result)

  return{
    hasError,
    errorMessages,
    userData
  }
}