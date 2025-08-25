// react-quill.d.ts
declare module 'react-quill' {
    import { ComponentType } from 'react';
  
    interface ReactQuillProps {
      value: string;
      onChange?: (value: string) => void;
      theme?: string;
      className?: string;
      placeholder?: string;
      readOnly?: boolean;
      modules?: any;
      formats?: string[];
      [key: string]: any;
    }
  
    const ReactQuill: ComponentType<ReactQuillProps>;
  
    export default ReactQuill;
  }
  