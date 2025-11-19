'use client';

import { useState } from 'react';
import { Button, Checkbox, Group, TextInput } from '@mantine/core';
import { useForm } from '@mantine/form';
import { MantineProvider } from '@mantine/core';
import { sendMessage } from '../api/telegram';
import { notifications } from '@mantine/notifications';
import { Notifications } from '@mantine/notifications';


declare const ym: (counterId: number, method: string, goalName: string, params?: any) => void;

export default function Page() {
const [isLoading, setIsLoading] = useState(false);

  const form = useForm({
    mode: 'uncontrolled',
     initialValues: { name: '', email: '', telephon: '' },

    validate: {
      name: (value: string): string | null => value ? null : 'Name is required', // функция вместо строки
      // email: (value: string): string | null => (/^\S+@\S+$/.test(value) ? null : 'Invalid email'),
      telephon: (value: string): string | null => {
  if (!value) return 'Требуется телефон';
  
  // Международный формат: +7 (XXX) XXX-XX-XX или подобный
  const phoneRegex = /^(\+?\d{1,3}[\s\-]?)?(\(?\d{1,4}\)?[\s\-]?)?[\d\s\-]{5,}$/;
  
  if (!phoneRegex.test(value)) {
    return 'Неверный формат телефона';
  }
  
  // Проверяем что есть достаточное количество цифр
  const digitCount = (value.match(/\d/g) || []).length;
  if (digitCount < 10) return 'Должен содержать не менее 10 цифр';
  
  return null;
}
    },
  });

  const handleSubmit = async ({
    email, name, telephon
  }: typeof form.values): Promise<void> => {
    try {
        setIsLoading(true)

        const message = `почта: ${email} имя: ${name},телефон: ${telephon}`;
        await sendMessage(message);

        ym(104717987, 'reachGoal', 'cta-button', {
        formName: 'callback-form',
        userName: name,
        userPhone: telephon,
        userEmail: email
      });

      alert( 
     'Заявка отправлена! Мы скоро вам перезвоним.',
      
    );
    notifications.show({
      title: 'Успешно!',
      message: 'Ваше сообщение отправлено',
    });
    }
    catch (e){
        form.setFieldError('email', e as string)
    }finally{
        setIsLoading(false)
    }
  };

  return (
     
      <MantineProvider>
    <div  className=" relative w-100% border-[#dcdddd] border-2 rounded-2xl  mt-20 mb-60">
      
     <form  className="relative  text-[#cd5700] section-description mt-5 w-full text-center font-serif font-bold " onSubmit={form.onSubmit(handleSubmit)}>
         <h1 className="rounded-xl  bg-[#ffffff] text-[#6B8E23] ">Закажите звонок и мы Вам перезвоним!</h1><br/>
      <TextInput {...form.getInputProps('name')} label="Имя" placeholder="Ваше Имя"  style={{fontSize: '26px'}}/> <br />
      <TextInput {...form.getInputProps('telephon')} label="Телефон" placeholder="+7 (XXX) XXX-XX-XX" style={{fontSize: '26px'}}/><br />
      <TextInput
        withAsterisk
        label="Email"
        placeholder="Your@email.com"
        key={form.key('email')}
        {...form.getInputProps('email')}
        style={{fontSize: '26px'}}
      /> <br />

     
      <Group justify="flex-end" mt="md">
        <Button  className=" bg-white hover:bg-[#99bb55] border-[#6B8E23] border-2 rounded-2xl px-5 m-5" loading={isLoading} type="submit">Отправить</Button>
      </Group>
      <br />
      
    </form>
         
    </div>
    
       
    </MantineProvider>
  );
}