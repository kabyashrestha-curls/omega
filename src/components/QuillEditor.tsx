import React, { useState, useEffect, useRef } from 'react';
import ReactQuill from 'react-quill';
import 'quill/dist/quill.snow.css';
import heic2any from 'heic2any'; // Import heic2any for file conversion

interface QuillEditorProps {
  onChange: (content: string) => void;
  initialContent?: string;
  required?: boolean;
}

const QuillEditor: React.FC<QuillEditorProps> = ({ onChange, initialContent = '', required = false }) => {
  const [editorHtml, setEditorHtml] = useState(initialContent);
  const [isValid, setIsValid] = useState(true);
  const isMounted = useRef(false);
  const editorRef = useRef<any>(null); // simplest workaround


  useEffect(() => {
    if (isMounted.current) {
      onChange(editorHtml);
    } else {
      isMounted.current = true;
    }
  }, [editorHtml, onChange]);

  useEffect(() => {
    if (required) {
      validateContent(editorHtml);
    }
  }, [editorHtml, required]);

  const validateContent = (content: string) => {
    const isValid = content.trim().length > 0;
    setIsValid(isValid);
  };

  const handleBlur = () => {
    if (required) {
      validateContent(editorHtml);
    }
  };

  const modules = {
    toolbar: [
      [{ 'header': '1' }, { 'header': '2' }, { 'font': [] }],
      [{ 'size': [] }],
      ['bold', 'italic', 'underline', 'strike', 'blockquote'],
      [{ 'list': 'ordered' }, { 'list': 'bullet' }, { 'indent': '-1' }, { 'indent': '+1' }],
      ['link', 'image', 'video'],
      ['clean'],
    ],
    clipboard: {
      matchVisual: false,
    },
  };

  const formats = [
    'header', 'font', 'size',
    'bold', 'italic', 'underline', 'strike', 'blockquote',
    'list', 'bullet', 'indent',
    'link', 'image', 'video'
  ];

  const handleEditorChange = async (html: string) => {
    let updatedHtml = html;

    // Handle base64 image conversion and upload
    const regex = /<img src="data:image\/([^;]+);base64,([^"]+)"/g;
    let match;

    while ((match = regex.exec(html)) !== null) {
      const [, fileType, base64Image] = match;
      try {
        const file = base64ToFile(base64Image, fileType, `upload.${fileType}`);
        const imageUrl = await handleImageUpload(file);
        if (imageUrl) {
          updatedHtml = updatedHtml.replace(
            `src="data:image/${fileType};base64,${base64Image}"`,
            `src="${imageUrl}"`
          );
        } else {
          console.error('Failed to upload image.');
        }
      } catch (error) {
        console.error('Failed to upload image:', error);
      }
    }

    setEditorHtml(updatedHtml);
    if (required) {
      validateContent(updatedHtml);
    }

    onChange(updatedHtml); // Ensure content with image URLs is passed to parent
  };

  // Function to convert base64 string to File
  const base64ToFile = (base64: string, fileType: string, fileName: string): File => {
    const byteString = atob(base64);
    const ab = new ArrayBuffer(byteString.length);
    const ia = new Uint8Array(ab);
    for (let i = 0; i < byteString.length; i++) {
      ia[i] = byteString.charCodeAt(i);
    }
    return new File([ab], fileName, { type: `image/${fileType}` });
  };

  const handleImageUpload = async (file: File): Promise<string | null> => {
    try {
      const convertedFile = await handleHEICFileConversion(file);
      const fileToUpload = convertedFile || file;

      const formData = new FormData();
      formData.append('file', fileToUpload);

      const response = await fetch('/api/upload-image', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to upload image');
      }

      const data = await response.json();
      return data.imageUrl; // Ensure the API returns an image URL
    } catch (error) {
      console.error('Error uploading image:', error);
      return null;
    }
  };

  // Convert HEIC files to JPEG
  const handleHEICFileConversion = async (file: File): Promise<File | null> => {
    if (file.type === 'image/heic' || file.type === 'image/heif') {
      try {
        const heicFiles = await heic2any({ blob: file, toType: 'image/jpeg' });

        if (Array.isArray(heicFiles)) {
          const convertedFile = new File([heicFiles[0]], file.name, { type: 'image/jpeg', lastModified: Date.now() });
          return convertedFile;
        }

        const convertedFile = new File([heicFiles], file.name, { type: 'image/jpeg', lastModified: Date.now() });
        return convertedFile;
      } catch (error) {
        console.error('Error converting HEIC file:', error);
        return null;
      }
    }
    return file; // If the file is not HEIC, return it as is
  };


  // Override Quill's default image handler
  const imageHandler = () => {
    const input = document.createElement('input');
    input.setAttribute('type', 'file');
    input.setAttribute('accept', 'image/*');  // Allow all image types, including HEIC
    input.click();
  
    input.onchange = async (e: any) => {
      const file = e.target.files[0];
      if (file) {
        const imageUrl = await handleImageUpload(file);
        if (imageUrl) {
          const editor = editorRef.current?.getEditor();
          const range = editor?.getSelection();
  
          if (range) { // Check if range is valid
            editor?.insertEmbed(range.index, 'image', imageUrl);
          } else {
            console.error('No selection range found');
          }
        }
      }
    };
  };
  

  // Add the custom image handler to Quill's toolbar
  useEffect(() => {
    const quill = editorRef.current?.getEditor();
    const toolbar = quill?.getModule('toolbar');
    if (toolbar) {
      toolbar.addHandler('image', imageHandler);
    }
  }, []);

  // After the editor is mounted, adjust all iframes' width
  useEffect(() => {
    const iframeElements = document.querySelectorAll('iframe');
    iframeElements.forEach((iframe) => {
      iframe.setAttribute('width', '100%');
      iframe.style.width = '100%';
      iframe.style.height = '400px'; 

    });
  }, [editorHtml]); // Re-run after content is updated

  return (
    <div>
      <ReactQuill
        ref={editorRef}
        theme="snow"
        className="react-quill"
        value={editorHtml}
        onChange={handleEditorChange}
        modules={modules}
        formats={formats}
        onBlur={handleBlur}
      />
      {!isValid && required && <p style={{ color: 'red' }}>Content is required!</p>}
    </div>
  );
};

export default QuillEditor;
