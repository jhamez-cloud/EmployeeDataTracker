let selectedRow = null;

function readFormData(){
    let formData = {
        fullname:document.getElementById('fullname').value,
        employeeCode:document.getElementById('emp-code').value,
        job:document.getElementById('job').value,
        salary:document.getElementById('salary').value,
    }
    return formData;
}

function insertData(htmlElement){
    let table = document.querySelector('.table-body');
    /* -----------------------ADDING NEW ROW------------------------------------------------------------ */
    let newRow = table.insertRow(table.length);
    /* -----------------------ADDING NEW TABLE DATA INTO EACH ROW--------------------------------------- */
    let tdata1 = newRow.insertCell(0);
    tdata1.innerHTML = htmlElement.fullname;

    let tdata2 = newRow.insertCell(1);
    tdata2.innerHTML = htmlElement.employeeCode;

    let tdata3 = newRow.insertCell(2);
    tdata3.innerHTML = htmlElement.job;

    let tdata4 = newRow.insertCell(3);
    tdata4.innerHTML = `GHS ${htmlElement.salary}`;

    let tdata5 = newRow.insertCell(4);
    tdata5.innerHTML = "<a onClick='edit(this)'>EDIT</a> <a onClick = 'ondelete(this)'>DELETE</a>";
}

document.querySelector('.submit').addEventListener('click',()=>{
    let formData = readFormData();
    if(selectedRow == null){
        insertData(formData);
    }else{
        update(formData);
    }
    
})

function resetForm(){
    document.getElementById('fullname').value = "";
    document.getElementById('emp-code').value = "";
    document.getElementById('job').value = "";
    document.getElementById('salary').value = "";
}

document.querySelector('.reset').addEventListener('click',()=>{
    resetForm();
})

function edit(td){
/* -----------------FIRST SELECT THE ROW----------------------------------------- */
    selectedRow = td.parentElement.parentElement;
/* -----------------THEN REPOPULATE FORM----------------------------------------- */
    document.getElementById('fullname').value = selectedRow.cells[0].innerHTML;
    document.getElementById('emp-code').value = selectedRow.cells[1].innerHTML;
    document.getElementById('job').value = selectedRow.cells[2].innerHTML;
    document.getElementById('salary').value = selectedRow.cells[3].innerHTML;
}


function update(formData){
    selectedRow.cells[0].innerHTML = formData.fullname;
    selectedRow.cells[1].innerHTML = formData.employeeCode;
    selectedRow.cells[2].innerHTML = formData.job;
    selectedRow.cells[3].innerHTML = formData.salary;
}


function ondelete(td){
    if(
        confirm("Are You Sure You Want To Delete This Record?")
    ){
        let row =  td.parentElement.parentElement;
        document.querySelector('.sub-table').deleteRow(row.rowIndex);
        resetForm();
    }
}