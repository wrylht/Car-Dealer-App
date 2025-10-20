window.addEventListener("load", setup);

class Cars {
    constructor(type, color, description, base_price, image) {
        this.type = type;
        this.color = color;
        this.description = description;
        this.base_price = base_price;
        this.image = image;
    }
}

async function read_cars_from_text_file() {
    return await fetch("./resources/cars_database.txt")
        .then(response => {
            // remove response headers, etc., leaving only the desired text
            return response.text();
        })
}

async function setup() {
    let file_contents = await read_cars_from_text_file();
    console.log(file_contents);
    all_cars = create_car_objects(file_contents);
    console.log(all_cars);
    retrieve_DOM_references();
    add_event_listeners();
    update_screen();
}

function create_car_objects(file_contents) {
    let car_list = [];
    let raw_data = file_contents.split(/\r?\n/);
    for (let i = 0; i < raw_data.length; i++) {
        let line = raw_data[i];
        
        if (line.trim()) {
            let key_and_value = line.split(":");
            if (key_and_value[0].trim() == "type") {
                type = key_and_value[1].trim();
            } else if (key_and_value[0].trim() == "color") {
                color = key_and_value[1].trim();
            } else if (key_and_value[0].trim() == "description") {
                description = key_and_value[1].trim();
            } else if (key_and_value[0].trim() == "price") {
                base_price = key_and_value[1].trim();
            } else if (key_and_value[0].trim() == "image") {
                image = key_and_value[1].trim();
            }
        } else {
     
            if (type && color && description && base_price && image) {
                let car = new Cars(type, color, description, base_price, image);
                car_list.push(car);
                
       
                type = color = description = base_price = image = undefined;
            }
        }
    }
    

    if (type && color && description && base_price && image) {
        let car = new Cars(type, color, description, base_price, image);
        car_list.push(car);
    }
    
    return car_list;
}
function retrieve_DOM_references() {
    car_type_selection_reference = document.getElementById("car_type");
    car_color_selection_reference = document.getElementById("car_color");
    car_image_reference = document.getElementById("car_image");
    car_description_reference = document.getElementById("description_details");
    car_no_insurance_reference = document.getElementById("no_insurance");
    car_threeyears_insurance_reference = document.getElementById("three_years_insurance");
}

function add_event_listeners() {
    car_type_selection_reference.addEventListener("change", update_screen);
    car_color_selection_reference.addEventListener("change", update_screen);
    car_no_insurance_reference.addEventListener("click", update_screen);
    car_threeyears_insurance_reference.addEventListener("click", update_screen);
}
function update_screen() {
    let car_type_selection = car_type_selection_reference.value;

    if (event && event.target === car_type_selection_reference) {
        update_car_color(car_type_selection);
    }
    
    let car_color_selection = car_color_selection_reference.value;

    let requested_car = selectedCar(car_type_selection, car_color_selection);

    update_car_image(requested_car);
    update_car_description(requested_car);
}

//car type selection
function selectedCar(car_type_selection, car_color_selection) {

    for (let car of all_cars) {
        if (car.type == car_type_selection && car.color == car_color_selection) {
            return car;
        }
    }
    return null;
}
function update_car_color(car_type_selection) {

    car_color_selection_reference.innerHTML = '';
    
   
    if (car_type_selection == "Ferrari") {
        append_color_option("red", "Red");        
        append_color_option("white", "White");    
        append_color_option("yellow", "Yellow"); 
    }
    else if (car_type_selection == "Lamborghini") {
        append_color_option("blue", "Blue");      
        append_color_option("green", "Green");    
        append_color_option("yellow", "Yellow"); 
    }
    else if (car_type_selection == "Mustang") {
        append_color_option("black", "Black");    
        append_color_option("silver", "Silver");  
        append_color_option("white", "White");    
    }
    car_color_selection_reference.dispatchEvent(new Event('change'));
}

function append_color_option(value, text) {
    let option = document.createElement("option");
    option.value = value;
    option.textContent = text;
    car_color_selection_reference.appendChild(option);
}

function update_car_image(requested_cars) {
    let car = requested_cars;
    car_image_reference.setAttribute("src", "./resources/images/" + car.image);
}

function update_car_description(requested_car) {
    let car = requested_car;
    let type = car.type;
    let color = car.color;
    let description = car.description;
    let base_price = car.base_price;
    let insurance_cost = parseFloat(base_price) * 0.3;
    if (car_no_insurance_reference.checked) {
        car_description_reference.value = "Car Type: " + type + "\nCar Color: "+ color +"\nDescription: "+ description + "\nBase Price: "+ base_price+ "\nInsurance cost: 0 ";
    }
    else {
        car_description_reference.value = "Car Type: " + type + "\nCar Color: "+ color +"\nDescription: "+ description +"\nBase Price: "+ base_price+"\nInsurance cost:" + insurance_cost.toFixed(2);
    }
}