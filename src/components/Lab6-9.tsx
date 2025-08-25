import React from 'react'
import {useFieldArray, useForm} from 'react-hook-form'
import {z} from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

const addressSchema = z.object({
  line1: z.string().min(1,"Require"),
  city: z.string().min(1,"Require"),
  zip: z.string().regex(/^\d{5}$/,"Zip must be 5 digits")
})

const schema = z.object({
  email: z.email('Invalid email form'),
  password: z.string().min(6,'password must be least 6'),
  confirmPassword: z.string(),
  age: z.number().min(18,'age must be at least 18'),
  name: z.string().min(1,"Required"),
  address: z.array(addressSchema).min(1,"At least one address")
}).refine((v) => v.password === v.confirmPassword, {
  message: "Password not match",
  path: ['confirmPassword']
})

type FormData = z.infer<typeof schema>

export function Lab6() {
  const {reset,control,register,handleSubmit,formState:{errors,isSubmitting}} = useForm<FormData>({
    resolver: zodResolver(schema),
    shouldFocusError: true,
    defaultValues:{
      age:18,
      address: [{line1: '', city: '', zip: ''}]
    }
  })

  const {fields,append,remove} = useFieldArray({control,name: 'address'})

  const onSubmit = (data:FormData) => {
    console.log(`Login submit:`,data)
    alert(`Login OK for ${data.email}`)
    reset()
  }

  return (
    <form style={formStyle} onSubmit={handleSubmit(onSubmit)}>
      <h3>Address</h3>
      {fields.map((f,i) => (
        <fieldset key={f.id} style={box}>
          <legend>Address #{i+1}</legend>
          <label>Line 1 : </label>
          <input {...register(`address.${i}.line1`)} />
          <br />
          {errors.address?.[i]?.line1 && <p className='error'>{errors.address[i].line1?.message}</p>}
          <br />
          <label>City : </label>
          <input {...register(`address.${i}.city`)} />
          <br />
          {errors.address?.[i]?.city && <p className='error'>{errors.address[i].city?.message}</p>}
          <br />
          <label>Zip : </label>
          <input {...register(`address.${i}.zip`)} />
          <br />
          {errors.address?.[i]?.zip && <p className='error'>{errors.address[i].zip?.message}</p>}
          <br />
        </fieldset>
      ))} 
      <button type='button' onClick={() => append({line1: '', city: '', zip: ''})}>Add address</button>
      <button type='button' onClick={() => remove(fields.length >=2 ? fields.length - 1 : fields.length)}>Remove address</button>
      <br />
      <h3>Login form</h3>
      <label>Name :</label>
      <input type='text' placeholder='put your name' {...register('name')} />
      {errors.name && <p className='error'>{errors.name?.message}</p>}
      <label>Email :</label>
      <input type='email' placeholder='you@example.com' {...register('email')} />
      {errors.email && <p className='error'>{errors.email?.message}</p>}
      <label>Age :</label>
      <input type='number' placeholder='18+ only' {...register('age',{valueAsNumber:true})} />
      {errors.age && <p className='error'>{errors.age?.message}</p>}
      <label>Password :</label>
      <input type='password' placeholder='xxxxxx' {...register('password')} />
      {errors.password && <p className='error'>{errors.password?.message}</p>}
      <label>Confirm Password :</label>
      <input type='password' placeholder='xxxxxx' {...register('confirmPassword')} />
      {errors.confirmPassword && <p className='error'>{errors.confirmPassword?.message}</p>}
      <button type='submit' disabled={isSubmitting}>
        Login
      </button>
    </form>
  )
}

const formStyle: React.CSSProperties = { display: "grid", gap: 8, maxWidth: 360 };
const box: React.CSSProperties = {border: "1px solid #000",borderRadius: 8,padding:12}


