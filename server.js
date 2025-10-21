const {app}= requrie('./index');
const PORT=3000
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});