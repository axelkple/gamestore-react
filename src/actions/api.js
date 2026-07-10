import axios from "axios"; 
import { dGame } from "../reducers/dgame";
import { fetchall } from "./dGame";


const baseurl = "http://localhost:5197/"; 

export default {
    dGame(url = baseurl + 'games') {
        return {
            fetchall: () => axios.get(url),
            fetchbyid: (id) => axios.get(`${url}/${id}`),
            create: newRecord => axios.post(url, newRecord),
            update: (id, updateRecord) => axios.put(`${url}/${id}`, updateRecord),
            delete: id => axios.delete(`${url}/${id}`)
        }
    }
}