import { v4 as uuidv4 } from 'uuid';
import multer from "multer"
import { AppError } from '../utils/appError.js';


const fileUpload=(folderName)=>{


    const storage = multer.diskStorage({
        destination: (req, file, cb)=> {
          cb(null,`uploads/${folderName}`)
        },
        filename:(req, file, cb)=>{
          cb(null,uuidv4()+"-"+file.originalname)
        }
      })
    
      function fileFilter(req, file, cb) {
        if (file.mimetype.startsWith('image')) {
            cb(null, true);
        }else{
            cb(new AppError('images only',401),false) 
        }
      }
      return multer({
        storage,
        fileFilter,
        limits: { fileSize: 2 * 1024 * 1024 } // ✅ حجم الملف الأقصى = 2MB
      });
    };



export const uploadSingleFile=(filedName,folderName)=> fileUpload(folderName).single(filedName)



export const uploadMixFile = (fields,folderName) =>  fileUpload(folderName).fields(fields)
  
  


  