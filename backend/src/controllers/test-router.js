// File: controllers/test-controller.js

export function welcomeMessage(req,res){
    const language = req.query.lang;
    if(language === 'pl'){
        res.send('Witajcie towarzyszu')
    } else {
        res.send('Hello there!')
    }
}