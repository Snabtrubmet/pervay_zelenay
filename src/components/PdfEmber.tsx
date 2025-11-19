// components/PdfEmbed.tsx
const PdfEmbed: React.FC<{ file: string }> = ({ file }) => {
    return (
      <div className='container mx-auto py-4 pt-5 mt-5 px-6 md:px-20 lg:px-32 my-20 w-full overflow-hidden '>
      <embed
  src={file}
  className="w-full min-h-[70vh] max-h-[90vh] object-cover"
/>
      </div>
    );
  };
  
  export default PdfEmbed;
  