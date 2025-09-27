## WELCOME TO ( সহজ সরল সিম্পল ) ASSIGNMENT-07 QUESTIONS ANSWERS--😊

## Answer to question no. 1

Jsx এর পূর্ণরুপ হলো (JavaScript Xml) আর এটা Html like Js। Jsx এর মধ্যে আমরা মূলত Components তৈরি করে কাজ করি। Browser Jsx পড়তে পারে না। Browser শুধু Html, Css, JavaScript পড়তে পারে এজন্য Jsx কে Compiler দ্বারা Compile করে JavaScript এ রূপান্তর করে তবেই Browser পড়তে পারে।

## Answer to question no. 2

State হলো একটা অবস্থা যার উপর নির্ভর করে React এ অনেক কিছু change হয়। আর Props হলো Dynamically ডাটা আদান-প্রদান করে। Props এসেছে JavaScript এর Property থেকে। Props আমরা Distructuring করেও use করি।

## Answer to question no. 3

UseState হলো একধরনের Function, যা React আমাদের কে প্রদান করে এবং এটাকে আমরা Hook বলি। এটাতে Functionally একটা State এবং State কে change করতে SetState নামে একটা Function থাকে। এবং Initially ডাটা set করার জন্য একটা Function থাকে। যার পেটের ভিতরেই State, SetState থাকে।

## Answer to question no. 4

সাধারণত যদি কোনো একটা Component এর ভিতর কোনো কিছু Change করা লাগে তাহলে ওই Component এর ভিতর UseState declare করে কাজ করি। আর যদি তার Parent কোনো সেই Component এর ডাটা লাগে সেক্ষেত্রে আমরা Lift up State পদ্ধতি ব্যবহার করে কাজ করি। এজন্য তার Parent এ useState declare করা হয় এবং Props এর মাধ্যমে সেই নির্দিষ্ট জায়গায় পাঠিয়ে আমরা ডাটা প্রদান করতে পারি। এক্ষেত্রে Primitive ডাটা হলে সরাসরি SetState এ দেই আর non-Primitive ডাটা নতুন Array তৈরি করে আগের ডাটা কে Spread operator ব্যবহার করে সেটাকে আগে কপি করে তার পর child component এর ডাটা দিলে কাজ হয়ে যাবে।

## Answer to question no. 5

React এ event handling এর ক্ষেত্রে আগে একটা Function তৈরি করতে হবে তারপর onClick এর মাধ্যমে function টাকে access করতে হবে । Normal JavaScript এর event handling এর মতো কিন্তু React না। React এ event handling এর ক্ষেত্রে onClick Camel case এর হবে, String এর পরিবর্তে {}bracket use করতে হবে, এবং সরাসরি function লিখে () দিলে call হয়ে যাবে। এজন্য শুধু function এর নাম লিখলেই হবে। এমন কি আমরা চাইলে onClick এ Function তৈরি করে কাজ করতে পারি। আর function কে ডাটা দিতে চাইলে সরাসরি Function এর ভিতর () এ ডাটা না দিয়ে আর একটা function এর ভিতর সেই function টা কে call করে ডাটা দিব। এক্ষেত্রে ডাটা নেওয়া function টা by default call হবে না।
