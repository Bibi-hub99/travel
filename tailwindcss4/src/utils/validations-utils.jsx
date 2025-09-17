export const isEmailValid = (email) => {

    const emailAccount = `${email}`

    if(emailAccount.trim() !== ""){
        let firstLetter = emailAccount.slice(0,1)
        if(!firstLetter.match(/[0-9]/g)){
            if(emailAccount.length >= 10){
                if(emailAccount.includes('@gmail.com')){
                    return true
                }else{
                    throw "email must include @gmail"
                }
            }else{
                throw "email must have 10 chars or more"
            }
        }else{
            throw "email must begin with letter"
        }
    }else{
        throw 'enter email'
    }

}

export const isPassValid = (password) => {
    const userPassword = `${password}`
    if(userPassword.trim()!==""){

        if(userPassword.match(/[A-Z]/g)){

            if(userPassword.match(/[a-z]/g)){

                if(userPassword.match(/[0-9]/g)){
                    if(userPassword.length >= 8){
                        return true
                    }else{
                        throw `password must have 8 chars`
                    }
                }else{
                    throw "password must have at least one number"
                }

            }else{
                throw 'must have lowercase'
            }

        }else{
            throw 'must have uppercase'
        }
    }else{
        throw 'enter password'
    }
}

export const isNotEmpty = (input,inputName) =>{

    const inputValue = `${input}`
    if(inputValue.trim() !==""){
        return true
    }else{
        return false
    }

}

export const isLetter = (input) => {
    const inputValue = `${input}`
    if(!inputValue.match(/[0-9]/g)){
        return true
    }
}

export const isNamesValid = (input,inputName) =>{

    const inputValue = `${input}`
    if(isNotEmpty(inputValue,inputName)){
        if(isLetter(input)){
            return true
        }else{
            throw `${inputName} must contain only letters`
        }
    }else{
        throw `Enter your ${inputName}`
    }

}

export const isNumberValid = (input,inputName) => {
    const inputValue = `${input}`
    if(isNotEmpty(inputValue,inputName)){
        if(!isNaN(inputValue)){
            if(inputValue.length === 10){
                return true
            }else{
                throw `${inputName} must have 10 digits`
            }
        }else{
            throw `${inputName} must have digits only`
        }
    }else{
        throw `Enter ${inputName}`
    }
}

export const isCorrectLength = (input,length,condition) => {

    if(condition === 'gt'){
        return input.length >= length
    }else if(condition === 'lt'){
        return input.length <= length
    }else if(condition === 'eq'){
        return input.length === length
    }

}

export const isIDValid = (input) => {

    if(isNotEmpty(input)){

        if(!isNaN(input)){

            if(isCorrectLength(input,13,'eq')){
                return true
            }else{
                throw 'ID must be 13 characters long'
            }

        }else{
            throw 'ID must only have numbers not letters'
        }

    }

}