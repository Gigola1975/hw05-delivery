# HW05 - Delivery

## Program description
This program calculates delivery fees based on order total, distance and membership.

## Delivery rules
- Members get free delivery.
- Orders of 50 GEL or more get free delivery.
- Other orders cost 3 GEL plus 0.5 GEL per kilometer.

## Test results

### Test 1 - Member
- Order: 30 GEL
- Distance: 6 km
- Member: true
- Result: Delivery fee: 0 GEL. Free delivery: true.

### Test 2 - Large order
- Order: 70 GEL
- Distance: 5 km
- Member: false
- Result: Delivery fee: 0 GEL. Free delivery: true.

### Test 3 - Small order, long distance
- Order: 42 GEL
- Distance: 10 km
- Member: false
- Result: Delivery fee: 8 GEL. Free delivery: false.

## Error encountered
Error type: MODULE_NOT_FOUND.

Cause: Node.js could not find delivery.js because it was saved in a different folder.

Solution: I used Save As in VS Code and saved delivery.js in the correct folder.