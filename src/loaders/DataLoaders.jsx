import { apiFetch } from "../api/apiFetch"

const getData = async (path) => {
    try {
        return await apiFetch(path)
    }catch (error) {
        console.log(error)
        throwerror;
    }
}


//Blogs

export const blogsLoader = async () => await getData('/blogs')