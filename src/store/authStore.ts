import { create } from "zustand"

interface IAuthStore {
    name: string
    email: string
    age?: number
    onLogin: (data: any) => void 
    onLogOut: () => void
}

const useAuthStore = create<IAuthStore>((set) => ({
    name: "",
    email: "",
    onLogin:(data: any) => {
        set(() => ({...data}))
    },
    onLogOut: () => {
        set(() => ({
            name: "",
            email: ""
        }))
    }
}))

export default useAuthStore