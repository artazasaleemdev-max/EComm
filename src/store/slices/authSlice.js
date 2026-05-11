export const createAuthSlice = (set, get) => ({
    registerUser: [],
    loginUser: null,
    authLoading: false,
    userIdSeries: null,

   register: async (data)=>{
     set({ authLoading: true });
     await new Promise(resolve => setTimeout(resolve, 2000));
     
     const users = get().registerUser || [];
     const isUserExist = users.find((user)=> user.email === data.email);
     
     if(isUserExist){
        set({ authLoading: false });
        return {success: false, message: "User already registered, please use another email!"};
     }
     const newUser = {
        ...data,
        id: get().userIdSeries + 1 || 1,
     };

    const updatedUsers = [...users, newUser];
    set({registerUser: updatedUsers, userIdSeries: newUser.id, authLoading: false})
    return {success: true, message: "User registered successfully"}
   },

   login: async (data)=>{
    set({ authLoading: true });
    await new Promise(resolve => setTimeout(resolve, 2000));

    const users = get().registerUser || [];
    const isUserExist = users.find((user)=> user.email === data.email && user.password === data.password);
    
    if(!isUserExist){
        set({ authLoading: false });
        return {success: false, message: "Email or Password is incorrect!"}
    }

    const storeUser = {
        id: isUserExist.id,
        email: isUserExist.email,
        token: "token_" + Date.now(),
    }
    
    set({loginUser: storeUser, authLoading: false});
    return { success: true, message: "User login successfully"}
   },

   logout: ()=>{
    set({loginUser: null, cart: []});
    return { success: true, message: "Logout successfully"}
   }
})