//answer 1
var first_name = prompt("Enter first name");
while(first_name == null || first_name ==undefined || first_name == ''){
    first_name = prompt("Enter first name");
}

var last_name = prompt("Enter last name");
while(last_name == null || last_name == undefined || last_name == ''){
    last_name = prompt("Enter last name");
}

alert(`Welcome ${first_name} ${last_name} to the site`);

//answer 2
var favorite_phone = prompt("Enter your favorite phone");
while(favorite_phone == null || favorite_phone == undefined || favorite_phone == ''){
    favorite_phone = prompt("Enter your favorite phone");
}

alert(`My favorite phone is: ${favorite_phone}\nLength of string: ${favorite_phone.length}`);

//answer 3
var finding_index_word = 'Pakistani';
alert(`String: ${finding_index_word}\nIndex of 'n': ${finding_index_word.indexOf('n')}`);

//answer 4
var finding_last_index_word = 'hello world';
alert(`String: ${finding_last_index_word}\nLast Index of 'l': ${finding_last_index_word.lastIndexOf('l')}`);

//answer 5
var char_at_index_word = 'Pakistani';
alert(`String: ${char_at_index_word}\nCharacter at index 3: ${char_at_index_word.charAt(3)}`);

//answer 6
var first_name_concat = prompt("Enter first name");
while(first_name_concat == null || first_name_concat ==undefined || first_name_concat == ''){
    first_name_concat = prompt("Enter first name");
}

var last_name_concat = prompt("Enter last name");
while(last_name_concat == null || last_name_concat == undefined || last_name_concat == ''){
    last_name_concat = prompt("Enter last name");
}

alert(`Welcome ${first_name_concat.concat(' ', last_name_concat)} to the site`);

//answer 7
var city_name = 'Hyderabad';
var template = `City: ${city_name}<br> After replacement: ${city_name.replace('Hyder', 'Islam')}`;

document.write(template);

//answer 8
var text_with_and = "Ali and Sami are best friends. They play cricket and football together.";
document.write(text_with_and.replaceAll('and', '&'));

//answer 9
var string_number = "472";
var template = `Value: ${string_number}<br>Type: ${typeof(string_number)}<br>Value: ${parseInt(string_number)}<br>Type: ${typeof(parseInt(string_number))}`

document.write(template);

//answer 10
var upperCase = prompt("Enter text to uppercase");
while(upperCase == null || upperCase == undefined || upperCase == ''){
    upperCase = prompt("Enter text to uppercase");
}

document.write(`User input: ${upperCase}<br>Upper case: ${upperCase.toUpperCase()}`);

//answer 11
var capitalCase = prompt("Enter text to uppercase");
while(capitalCase == null || capitalCase == undefined || capitalCase == ''){
    capitalCase = prompt("Enter text to uppercase");
}

document.write(`User input: ${capitalCase}<br>Title case: ${capitalCase[0].toUpperCase() + capitalCase.slice(1,20).toLowerCase()}`);

//answer 12
var point_number = 35.36;

document.write(`Number: ${point_number}<br>Result: ${point_number.toString().replace('.', '')}`);

//answer 13
var clean_text = prompt("Please enter a valid username");
while(clean_text == null || clean_text == undefined || clean_text == '' || clean_text.charCodeAt() == 33 || clean_text.charCodeAt() == 44 || clean_text.charCodeAt() == 46 || clean_text.charCodeAt() == 64 ){
    clean_text = prompt("Please enter a valid username");
}

//answer 14
var bakery_items = ["cake", "apple pie", "cookie", "chips", "patties"];

var search_item = prompt("Which bakery item you want?");
while(search_item == null || search_item == undefined || search_item == ''){
    search_item = prompt("Which bakery item you want?");
}

search_item = search_item.toLowerCase();
var found_index;

for(i=0; i<bakery_items.length; i++){
    if(search_item == bakery_items[i].toLowerCase() ){
        found_index = i;
        break;
    }
}

if(found_index != undefined){
    alert(bakery_items[found_index].toLowerCase() + " is available at index " + found_index + " in our bakery");
}
else{
    alert("We are sorry " + search_item + "  is not available in our bakery");
}

//answer 15
var alphabets = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o' ,'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z' ];
var numbers = ['0','1','2','3','4','5','6','7','8','9'];

// || ! valid_password.includes(alphabets) || ! valid_password.includes(numbers) 
var valid_password = prompt("Please enter a valid password");
while(valid_password == null || valid_password == undefined || valid_password == ''){
    valid_password = prompt("Please enter a valid password");
}

var template = `Entered password: ${valid_password}<br>`;

if( numbers.includes(valid_password[0]) ){
    template = template + `Password cannot begin with a number<br>`;
} 

if( valid_password.length < 6){
    template = template + `Password Should be at least 6 characters<br>`;
}

var contains_alphabet = false;
for(i=0; i<alphabets.length; i++){
    if(valid_password.includes(alphabets[i])){
        contains_alphabet = true;
        break;
    }
}

var contains_numbers = false;
for(i=0; i<numbers.length; i++){
    if(valid_password.includes(numbers[i])){
        contains_numbers = true;
    }
}

if(!contains_alphabet){
    template = template + `Password Should include at least 1 alphabet<br>`;
}

if(!contains_numbers){
    template = template + `Password Should include at least 1 number<br>`;
}

if(!contains_alphabet || !contains_numbers){
    template = template + `Please enter a valid password<br>`;
}
else{
    template = template + `Invalid password<br>`;
}

document.write(template);

//answer 16
var splitting_string = 'University of Karachi';
var template = ``;
var splitted = splitting_string.split('');

for(i=0; i<splitted.length; i++){
    template = template + splitted[i] + '<br>';
}

document.write(template);


//answer 17
var last_chat_input = prompt("Enter input:");
while(last_chat_input == null || last_chat_input == undefined || last_chat_input == ''){
    last_chat_input = prompt("Enter input:");
}

document.write(`User Input: ${last_chat_input}<br>Last character of input: ${last_chat_input[ last_chat_input.length - 1 ]}`);


//answer 18
var quick_brown = 'The quick brown fox jumps over the lazy dog';
var splitted = quick_brown.split(' ');
var count = 0;
var target = 'the';

for(i=0; i<splitted.length; i++){
    if(splitted[i].toLowerCase() == target){
        count++;
    }
}

document.write(`Text: ${quick_brown}<br>There are ${count} occurence(s) of word '${target}'`);
