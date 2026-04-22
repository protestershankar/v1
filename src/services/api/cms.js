import axios from 'axios';
import { applyInterceptors } from './interceptors';

const cmsClient = axios.create({
    baseURL: import.meta.env.VITE_CMS_API_URL || 'http://localhost:8080/api/cms',
    headers: {
        'Content-Type': 'application/json',
    },
});

export const cms = applyInterceptors(cmsClient);
export default cms;
