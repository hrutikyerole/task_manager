function userReducer(user, action) {
    console.log("userreducer");
    switch(action.type){
        case "SET_USER":{
            return action.payload; // after submit of login, sets user and user state becomes all user data action.data.user or action.payload
        }
        case "UNSET_USER":{
            return {};
        }
        default: return user;
    }
}
export default userReducer;