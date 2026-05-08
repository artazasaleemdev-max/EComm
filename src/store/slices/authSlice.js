export const createAuthSlice = (set, get) => ({
    registerUser: [],
    loginUser: null,
    loading: false,

   register: async (data)=>{
     set({ loading: true });
     await new Promise(resolve => setTimeout(resolve, 2000));
     
     const users = get().registerUser || [];
     const isUserExist = users.find((user)=> user.email === data.email);
     
     if(isUserExist){
        set({ loading: false });
        return {success: false, message: "User already registered, please use another email!"};
     }

    const updatedUsers = [...users, data];
    set({registerUser: updatedUsers, loading: false})
    return {success: true, message: "User registered successfully"}
   },

   login: async (data)=>{
    set({ loading: true });
    await new Promise(resolve => setTimeout(resolve, 2000));

    const users = get().registerUser || [];
    const isUserExist = users.find((user)=> user.email === data.email && user.password === data.password);
    
    if(!isUserExist){
        set({ loading: false });
        return {success: false, message: "Email or Password is incorrect!"}
    }

    const storeUser = {
        email: data.email,
        password: data.password,
        token: "token_" + Date.now(),
    }
    
    set({loginUser: storeUser, loading: false});
    return { success: true, message: "User login successfully"}
   }
})