const baseUrl = "https://api.telegram.org/bot8385271107:AAGvaLpxEUlniRVQPGR4-G7LtNmKwy9gA78/";

export const sendMessage =async (message: string): Promise<void> => {
    const url :string = `${baseUrl}sendMessage?chat_id=-1003008499425&text=${message}`;

    const response = await fetch(url);
   if(!response.ok) {
    const error = await response.json();
    
    await Promise.reject(error.description || 'Что-то не так!!!')
   }
}