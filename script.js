// Products Data
const products = [
  // слаксы
  {
    id: 1,
    name: '',
    category: 'pants',
    categoryName: 'Слаксы',
    // FIX BY CHATGPT FILTER
    price: 29890,
    oldPrice: 31990,
    image: 'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQlDyacpK6aCJ4YE8aQY_loTsz3vOHjPEzNo6lGnQH8ZaRLtftmzQGoKF6F9bVR3QJd_DaWTaq184X_fq9l7-AyfZR5e7cVi__j6It0dW7WxWc46-GOv_qH&usqp=CAc',
    isNew: false,
    isSale: true
  },
  
{
    id: 2,
    name: '',
    category: 'pants',
    categoryName: 'слаксы',
    // FIX BY CHATGPT FILTER
    price: 20000,
    oldPrice: null,
    image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRY7f4uJ-jjtO_l0SXma3IR82WgB9yPD5aWC92N0gWejh3fnazp8l3ORnBfEj-BuJSl2S_CoPGndZSK3ky8wzUpKMGA7WRWnUsEnyKEZ0j7rcjzBEWGpBsukcN-ZfwzfTU9xUzC4AY&usqp=CAc',
    isNew: true,
    isSale: false
  },
  
{
    id: 3,
    name: '',
    category: 'pants',
    categoryName: 'Слаксы',
    // FIX BY CHATGPT FILTER
    price: 20000,
    oldPrice: 31990,
    image: 'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSxLlsA-3l3Cgi2rV5tXxHbMebIIDaU-HV059-7rVZKiRPuBvo2f1xz9dlIAz1NozrzGru6Z4oP_Mh0a9XL6onJ3-6rMPJXwR7oib0lXC-r9YJhFw4iZ6ThwvjP4MYhzJuh0oi4Myc&usqp=CAc',
    isNew: false,
    isSale: true
  },

  {
    id: 4,
    name: '',
    category: 'pants',
    categoryName: 'Слаксы',
    // FIX BY CHATGPT FILTER
    price: 19890,
    oldPrice: 24990,
    image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQX0ot4QbP1NBm8LZVPW7XSd3Mg5e-hIMdlrijU2_LppG8QYvsfa9MuwH_Wxve0Ly8BN2zDxjZ5fX5hZEt9xIsm7eW-28YmSfgzWZCZSXOdHbuzkjzMwMWdh-eOUVgfyN6D_Q230g&usqp=CAc',
    isNew: false,
    isSale: true
  },


  {
    // FIX BY CHATGPT FILTER
    // FIX BY CHATGPT FILTER
    id: 5,
    name: '',
    category: 'pants',
    categoryName: 'Слаксы',
    // FIX BY CHATGPT FILTER
    price: 29890,
    oldPrice: 31990,
    image: 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQjoTemGXNw5Hb6Y9Ow1GDsE0msIZr9saOLs5p-Vqc_l3RLP_Z0v9sYLnPTNfvEsLQ18CMRLTP8RulLwm37fOaHE55FUSd3mxI3M8ELDTkLOxoGiBkGEKneB80KMItJWHRM6IDR2A&usqp=CAc',
    isNew: false,
    isSale: true
  },



  {
    id:6 ,
    name: '',
    category: 'pants',
    categoryName: 'Слаксы',
    // FIX BY CHATGPT FILTER
    price: 20000,
    oldPrice: 27990,
    image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRs4Lv2wNmedYfqlr2f8A0NymV1T5hF3jFXA1NhzIxThK3-tF0ODIzvuYDLFZ-9gaocs_Dx_P627zFU63sr61SrpJ-VtYdGqoMNahVGeumpAp8XrfLhh9Q1&usqp=CAc',
    isNew: false,
    isSale: true
  },


  {
    id: 7,
    name: '',
    category: 'pants',
    categoryName: 'Слаксы',
    // FIX BY CHATGPT FILTER
    price: 8990,
    oldPrice: 15990,
    image: 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcST2IEOVCdjY4DOHul4-7eO9-BAh8Hi_BV2YttZ2n29mmOZXhUn6Vrb9NRon99ofnPYxvvBmDvBome4ESx3uf_jRQFjN3g7WjiYaGdCz9RGSHjjQVIedTQa0Q&usqp=CAc',
    isNew: false,
    isSale: true
  },


  {
    id: 8,
    name: '',
    category: 'pants',
    categoryName: 'Слаксы',
    // FIX BY CHATGPT FILTER
    price: 29890,
    oldPrice: 31990,
    image: 'data:image/jpeg;base64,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',
    isNew: false,
    isSale: true
  },



   // аяк киим 
  {
    id: 9,
    name: '',
    category: 'shoes',
    categoryName: 'Аяк киім',
    // FIX BY CHATGPT FILTER
    price: 35990,
    oldPrice: null,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnNcZapabJOOPsuPyQMQeABX0FstpY6bO3mQ&s',
    isNew: true,
    isSale: false
  },
  

{
    id: 10,
    name: '',
    category: 'shoes',
    categoryName: 'Аяк киім',
    // FIX BY CHATGPT FILTER
    price: 85990,
    oldPrice: null,
    image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSITTj56GEHdyGrk_HF0I7Yd-KPCyJ5akJL2_zEitjWD9B8JfKALf2C5B-1UfcrNUVeD4nr_0yaW_C1r2M68uf9UoxFx5UtoqJhTA3jglGNTC32eaB6mFBHCospOLWZgfVrZxDdPWE&usqp=CAc',
    isNew: true,
    isSale: false
  },
  
  {
    id: 11,
    name: '',
    category: 'shoes',
    categoryName: 'Аяк киім',
    // FIX BY CHATGPT FILTER
    price: 73900,
    oldPrice: null,
    image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRZmvnFuLxfoeFdzlgR6GE2Zwop_B54oSGWthFHrvEP5kiOGIjIwUsAv_H7_7oCw3HEft-nMpndMDH5gyKTY_K2oO2BZoEAb6TMXSufIFr1zxyaH5NC355cGS4&usqp=CAc',
    isNew: true,
    isSale: false
  },
  
  {
    id: 12,
    name: '',
    category: 'shoes',
    categoryName: 'Аяк киім',
    // FIX BY CHATGPT FILTER
    price: 43900,
    oldPrice: null,
    image: 'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRq1537ssSWFIygFcsbQT0EHRijwZIf2h-DMic77TPPAWGo3JOeoanxd5t1sZFzMY43qZ3KdOXUIkibXV-lWcXC3j0uK3Wsb0cE6zJ2G2jfR_1KrducRy25A3qksuK60Ezud_c6NWaH&usqp=CAc',
    isNew: true,
    isSale: false
  },

  {
    id: 13,
    name: '',
    category: 'shoes',
    categoryName: 'Аяк киім',
    // FIX BY CHATGPT FILTER
    price: 56000,
    oldPrice: null,
    image: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxAPEBAQEBAPDw4PDw8PDw8PDw8PEA0PFREWFhUVFRYYHSggGBolGxUVITEhJSkrLi4vFx8zODMtNygtLisBCgoKDQ0NDw0PDysZFRkrLSsrKysrLSsrKy0rKy0rKystKysrKysrLSsrKysrKysrKysrKysrKysrKysrKysrK//AABEIAOEA4QMBIgACEQEDEQH/xAAcAAACAgMBAQAAAAAAAAAAAAAAAQIGBAUHAwj/xABBEAACAQIDBQUFBAgFBQEAAAAAAQIDEQQhMQUGEkFRE2FxgZEHIkKhsVLB0fAUMjNicoKS4SNDU7LxVGOis8Ik/8QAFgEBAQEAAAAAAAAAAAAAAAAAAAEC/8QAFxEBAQEBAAAAAAAAAAAAAAAAAAERIf/aAAwDAQACEQMRAD8A6WiSEiSCmiSEiSAaJISGgJIaEiSCmMSJANAA0QNDEMBoAQwAAGQAAAAAwAQwAAAAAAAYCAYgNQiSEiSNIaGhEkA0SRFEkA0SQkNBUkNCGgGiQkMgaABgCGIYAMAIAYAAAAAAAAAADAQwAAEMQGqsMBmmTQ0JEkFNDQkSQDRJEUSQUxiGBJDQhogYxDAYAADABkAAAAAAAAxDAAAAAAAAAAA1YwGaZA0IaCmiSPOFRSk4xabi7Stnwu17Pvs0ek2o2T1AaJIUbPT0GgGVffHfahs5dnbtsVJXjRi7KCekqkvhXdq/mZG++8i2bhZVVZ1pvs8PB6Oo03xP92KzfkuZ8/4nFTqSlUqTlUqVJOU5yd5Tk9WwLbU9ou0pVe0VeMIp3VKNKn2VulmnJrzudU3P3to7RhlaniYq9Sg3n/FD7Ufpz7/nymm7XainJRcpXUIt9Xy5+jLHsql+j1O0hWlGtQl+0p2jGnON75ysmnp330s8iPoRDKzunvfRx3+E5Rjior3oJrhq2WcqbTd13Xuu9ZlnRGgADAAAAGAAQAAAAAwAAAAAAAAAAA1owA0gK9vvvEtn4VzjZ4ipeFCLz962c2ukVn42XM31etGnCU5yUIQi5TlJ2UYpXbZwTfTb0sfialW7VKN6dCL+Gmudur1fj3BHZt0aTpYSinJylKmqtScndzqz9+cn4ykzD2ztZ9soxdrQV/Nmw2PlhIS5KhFrw4ClYjEOVWUur+XL5CJau+ycdxWubpoomysZwtF2wldVIJrVBZXIvbhiG8ThKV/dhh5VF41Kji//AFI5rxHTPbPClLFYeUqsbxoKE6UGpVrKpKSy0inxPN+j0OfSxdJK36NStZ5upiO0btrxKSjf+W3cB61scuDsqV1Tecm1nN52bWdpWdm07O2SS18YVHa2iTvZvn1sYXaW8e7UUajk9bIDbYbFulKM4zcJxalCUXaSktGrHXNwvaLDEuOFxc4rEt2p1fdhGt0jJZcM+Wln468WpySyis3q1m/UyaNO+UkmugH1IM5duJv44uOGx1VyjZKlialuKL0UajSzX7zz6t3uuoEaMAAAGAAAABAAAAAwEAwAAAAADXDAZpFE9rGPUaGHw3aqisVWk6kmpSXY0oObyjm/e4LLm7LJXOYUq+Aiv2GJxMs1erWhh4v+WCl9S1e2SrxY3Dwv+ywjlbp2lVr/AOEc/WTfRsI+hNlYiNbZ0akFZSwvEkvhfZ6eWhRZys7mj3P33qYCLozi6uHbbUbpSpt62vk0+hnYrerZ+co0MU27vg46cYruvm7CJY2WGxEnJRim5PRIx94t9amHpuhhatsQ3apUhaSpLnFNppyel1oVbau81SonClGOHpS1jTbc6i/em82tcskaCcykgqVZSk5TlKcpO8pTblKT6ybzb7yNWmm7p/Cko55fn7jzlL17gu+eX0f4EUWUdScakcnJJu1tM308TymlJWY4xS/ED2/SM+GMbWzvLK3guZ68Xe5P0SXgjHjNMcsW42iott6XyQGZRorml950/cff90ezwuMk5UUo06WIecqS0iqj+KK04tVzvqcshLnKT8I3S/E9KCu/iz5cUrL5gfUqf56jOM7m79VsElRxDliMIklDTtsP3RfxR7npyOt7K2lRxVKNahUVSnLK6ummtU08010ZGtZghiABiABgAAAABAAAAAAAGCMB2NI4P7TsVx7VxC+GmqNLwXYxb9JSl6FWl0Zm7y4ntsXiqr+PEVpLw43b5WNdGfLmtO9dPz+AQ7CbJCsBB3I2JsdGnxSSf6usn0is5P0uB5pjubTH7IxPaVnOEeKnBVqnA1w8D+zbX+xqQIyX56Cvy5NepOxGUfz1AKcUtPmeiqp5WvZ6nimNRV27a5sD3VeEM7N99m7eZl0ajkk0uFPP3s2vL+5hOolZdfoZUK8UvDkldoDI9588vBFi3T3mxOzpN05RnRk1KpRmmoTdkr/uysv1l0V72KxRrOavCPu6Xl6af8HquJ2XEkudo5+WYHft0d76O0YuKtSxMU3Og5cV4r4oSsuJZ5818yxnzJha7w9SNWnVnRrQd41ISUJL8V3M6ruP7R/0qrHDYng7SpJQo1aUXaU7fqzXJ96y8AuujAAyKQAAAMQwABDAAAAMMGhBKSWbdks2+iKj5lxeEqLjqOLcFVqU5S+zOMmmn5mA2WRbxU418VenfD18TWqwSz4Y1Jt2aeq5+Z4YrZVGsnPCzjfV0m/pfTwZUaSNTr6npc8qtKUW4yi4yWqasxRnbUg9GZOzcQ6c/dp06jkuFRqRcop8SknZNaOK1yMW5sNhVOzr0qrcVGFWmvezzbs7xWdrX87AXTaGBlXjFuNSVaNNSk4ylTpVJxavx3tzV7WyaepzqcHFuL1i3F+KdmX7eLanZutGXH7j4UouF025uM7vNpxmldrJxWrKAWoQABFJohp+cv7EwAi4pvNZr6HopJeCzIWfJXXT8BrLpfo7f8AZmGxEbd9+f0PWVZvTJd2vqYVNW6L5I9FWXj9AMqmj0jiIx733GBKV/ALoDqm5PtLdPhoY1uVLSOJbc6lNWyVRWvNcr69bnVcJiqdaCqUpwqU5fqzhJSi/NHyxF/m+hudg7xYnBT48PVlC7XFHWFTulF5P69Ar6UAoO7XtNw9e0MUlhquS7RXdCT73rDzuu8vkJqSUotSjJJqSaakuqa1IJAABQAAAAAAavt0Vv2h7a/Rtn13F2qVl+j07OzvPKTXhDifka6e1p9Sl+0HFVKqopydlxtLk5ZL1t95WVLWHlJcUbP3nFR53sn954Rk4u6bi+qume1LETptWej4rNXV+tjJwmNhaMKkFwReWXEs5Sb70s46fZ7wIS2jKaUaqVVLSWlSPhL7mY0kvhu1m9LNLvMqOBjNpQmm1Tc5u/u3SyXdd8WT5K4qdOthqiqJZ05XvrGSV001qk7NO66gYsHmel7NNcndM6LLdvBY2lCtTg6XaxU4ypPgavqnH9W6eTy5M0G0tx8RC7pSjXj9l/wCHP5uz9UXBodo7QdZxby4YKHLNptu9l1eXRJGHc9sVg6lKXDUhOEuk4uN/DqjxIAEIaYClL/hEOPwXzJTjfufyZHhfR/UCMm+r9QQ7E4Q8/oBGNu49Yskoru9ETVPwAjEY+z/KZJU/zf8AsAlL85DjLzGqXj6r8CfY/m4DjO3n+fUs27O92MwGVKalRvd0aqcqb68K1i++PncrsUloScwO9bob50doJQlw0cUr3ouWVRL4qbevhqreZaD5kw1dxkpRbUk04tNppp5NNaM7ruFvBLHYW9T9vRap1Xa3HleM7d6+aYVZgEAVICIwOW1sFI0+1ME5xcZw449Oj6ov9TC9xhV8BfkVhxjH7LcW7Xt0ks15mrqYdru8TtGL2PGWsU/FGgx+6sJXtG3gMVzKPFB3TlF9Ytp+qMpbTqOMoy97ii43yUs+d+ZYcbupVjnBp9zujSYrZVaH69KXjHP6EFj9ne2lGTwk3ZTbnQb0UtZw87cS8GdAOIQThJSjK04tSXJpp6nQdlbfU4xtVSm4ripyekrZpJ6+RZUWjE4WFWLjUhGcXrGSUkVTa+40JXlh5dnL/TneUH4PVfM31Hav2o+cfwZmUsXTnpJX6PJ/Mo5HtLZVbDO1Wm4Z2UtYS8JLJmA0dvrUYzi4yjGUWrOMkpJrvTKxtTcmjUvKi3Ql9m3FTv4ar18iYrnCYWRvMfupi6V/8PtI/apPi+WvyNNWoyg7TjKD6Si4v5kEGK4WHYAuSUyFh2AnxjVQ80iSQHqqh6KoeCRKP5QHrxBxGTDZlfglV7KapRWdSS4Id1nLVvoiWBwjbUpZR5d4Gw2f7kVZLifxNXt4fiXz2YVJrFzjxPhnh5ykr5ScZxs/FXfqymUoX0Xgi++zPZ0+2qYhp9mqUqUZ8nNyi2l1yQI6OAguGkgFcANTKmecqJltC4SssCWGXQ8Z4NdDaOBHgA0lTZyfIwq+xYP4UWfsyLogUHH7pUqmsIvyK9jtxNeByj3X4l8zrrw6POWFXQDiVTZOPw36kpSiuWq9JXRGlvDUpu1ei0+sbxfo8n6nZ6uzYy1SNXjd2KNVNSgnfqkEUbZ+8NOVlCrwv7FT3frk/I3dLar+KKffHIxNp+zanK7pSlTfdnH0ZX6+6W08L+xk6kVyhK2X8MsgLtTxtKXxcPdLL+x6Tw0ZrSMl5SRzl7bxVB2xFCS5XlCVNvz0foZuG3ooPXtKb8L/ADixotNfdrDz1oUr9VBJ/Iwqu5eGf+VbwnUX3mNQ3mp8sTb+JyX+5GZT3kX/AFNLzlSAxXuNR5Rl/XIS3FpfZl/XI2cd4v8Av0H/ADUia3lS1r4f+qn+I4NdDcWj9h/1z/Ey6G4lH/TXnKb+rPZ72QWuIo/yqMvpcxa2/dOOk6lR9IU1H5tIcG2w25OGWtKD/kj+Bl4uns/Z0O0qqlT+zFJOpN9Ix1ZRNob/AFed1CSpLrxdrUfgv1V5plZntCrUm52c6j/zKt5vyWi+Y1Vn29tSttGSc12GEg70qLdr/vT6v8+M9jbMjiJqKqQS04pN8K8lmzQ4XZeIxDTm5y8dPTQve7e7UoWbugi27E3QwlNKU/8A9E/3lw01/ItfO5aIRSSSSSSskkkku5Gt2fRcEkbBMjSdx3IXGBICIBWMIYFZKwWGCALCsSABcIcJIAqHADpkxgeLpEXh0ZAAYFXZ8JKzimnyaTuaTHbj4Ctfiw1K7+KMeCXrGxagsBzjF+yrCS/Z1K9LuU1Nf+Sb+ZqcR7KKi/Z4vLpOln6qX3HXbC4Qjidb2Y46N+GrQl5yi/8AaYdT2e7SXwwf8M4/ejvHCg4EB8/y3E2l/pPLpOJOluBjpP3qbXi7nfOBD4EBxnA+zqrlxos+zdxYwtdIv/Ch2BjSYLYFOnyRtaWHjHRHsBFNIkiKJANDEADuMiMDGGICoYAADAQwGAhgMBDCgYhgAAACAYAIBgAgGBAhgABYAGADEMAAAAYCADHGIZUAAADAAAYCAB3GIAHcYgAYxAFMAAAABgAAAAAAAAAwEAwIAAAAAAAxwACoYDABDAAAEMAAYgAYAADBAADAAABgAUAAAAABQAMCAAAAAGACAAA//9k=',
    isNew: true,
    isSale: false
  },


  {
    id: 14,
    name: '',
    category: 'shoes',
    categoryName: 'Аяк киім',
    // FIX BY CHATGPT FILTER
    price: 323900,
    oldPrice: null,
    image: 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQGBh8kmLmkEeB8AlypROouiiRx-VFPMsEX5VyEd-Nx9haS8APKdvbIcADcevQiaqC4PamBdLkjgECKLKfZY0Oq_zh9fAsgOQQm9NfJAnnjqAHRJVkf4FYJyrlaxo-hnpxUQ_BJXA&usqp=CAc',
    isNew: true,
    isSale: false
  },



  {
    id: 15,
    name: '',
    category: 'shoes',
    categoryName: 'Аяк киім',
    // FIX BY CHATGPT FILTER
    price: 96200,
    oldPrice: null,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXSY2NZjJh2O39QveJuFu7I1tX_kTPH-jq3w&s',
    isNew: true,
    isSale: false
  },



  {
    id: 16,
    name: '',
    category: 'shoes',
    categoryName: 'Аяк киім',
    // FIX BY CHATGPT FILTER
    price: 80000,
    oldPrice: null,
    image: 'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQ4ftNLR9bc5P0wQMfUC5UB5fwFZ0mK7laI4lZJrzpULu0EpZfhsnytd6aa7Ewt7VpMafqKhjqiINCQbpcr9oBRCGM5MPx5NogFWvo1a4mM99CQwe9lN0o8ddvAIWZiN5nVvwSlcds&usqp=CAc',
    isNew: true,
    isSale: false
  },




     // свиттер 

 {
    id: 17,
    name: '',
    category: 'свиттер',
    categoryName: 'свиттер',
    // FIX BY CHATGPT FILTER
    price: 35990,
    oldPrice: null,
    image: 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcT7yq2cXdgKckOWXfIbaLJNCBaFIu-u7eizUgoaPuKowHI419kq1OZ8QVpKj0_2HUBdh3w7Y_o1moyNTrmJ3D-D-XJ6jyaReJMa7MXO9EiwNkP2BAGsBg1B&usqp=CAc',
    isNew: true,
    isSale: false
  },

{
    id: 18,
    name: '',
    category: 'свиттер',
    categoryName: 'свиттер',
    // FIX BY CHATGPT FILTER
    price: 26990,
    oldPrice: null,
    image: 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRW95emu6pI0ZubiNue7Gy2HQcxf9Tc38RNv9CQ-YCrVAmKdJd4gB7xkfFHgahic7pP7BRXFztli8yyLoMr4KwaTjk_4gRMbHNz4q92b7Ln43npZpjtoK36&usqp=CAc',
    isNew: true,
    isSale: false
  },
  
  {
    id: 19,
    name: '',
    category: 'свиттер',
    categoryName: 'свиттер',
    // FIX BY CHATGPT FILTER
    price: 18990,
    oldPrice: null,
    image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQcGD59x-u2I9op6KnULEyjLL_hvOmXcC-apabzYpQgeBC9xhpd-jAhJrmH3eh1vRWGBirKg1WVhvMi_0dNZpps7enT3N-cw_L03P19p9yTHOcfn82ch0KN&usqp=CAc',
    isNew: true,
    isSale: false
  },
 {
    id: 20,
    name: '',
    category: 'свиттер',
    categoryName: 'свиттер',
    // FIX BY CHATGPT FILTER
    price: 15990,
    oldPrice: null,
    image: 'https://basket-14.wbbasket.ru/vol2057/part205727/205727049/images/big/1.webp',
    isNew: false,
    isSale: false
  },
 
// двойка
 
  {
    id: 21,
    name: '',
    category: 'suits',
    categoryName: 'двойка',
    // FIX BY CHATGPT FILTER
    price: 29990,
    oldPrice: null,
    image: 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSkQ58No_tHlyu8hYUxp7bH5ffeHNzA_9PlhOl2_WbNK8ParaZ1stbW0z3-THhA-1PLS5bRzno045PFRYR_dZ2UZlvfmcobmkOZV9OaggKpSnKtiEQ6cC_vHw&usqp=CAc',
    isNew: true,
    isSale: false
  },
 

  {
    id: 22,
    name: '',
    category: 'suits',
    categoryName: 'двойка',
    // FIX BY CHATGPT FILTER
    price: 39990,
    oldPrice: null,
    image: 'https://frankfurt.apollo.olxcdn.com/v1/files/zafcht5m0fbx1-UZ/image;s=800x800',
    isNew: true,
    isSale: false
  },
 
{
    id: 23,
    name: '',
    category: 'suits',
    categoryName: 'двойка',
    // FIX BY CHATGPT FILTER
    price: 33990,
    oldPrice: null,
    image: 'https://basket-21.wbbasket.ru/vol3568/part356815/356815350/images/c516x688/1.webp',
    isNew: true,
    isSale: false
  },
 
{
    id:24,
    name: '',
    category: 'suits',
    categoryName: 'двойка',
    // FIX BY CHATGPT FILTER
    price: 40990,
    oldPrice: null,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4CFr2wZNQHcs6D8ED-B5jPkFANV6RPH5tCA&s',
    isNew: true,
    isSale: false
  },
 

  // футболка
  {
    id: 25,
    name: '',
    category: 'tshirts',
    categoryName: 'Футболка',
    // FIX BY CHATGPT FILTER
    price: 25890,
    oldPrice: null,
    image: 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRAtua6TiOHDdIC8f_NkW9mIAmpCBiMAvP6bem1no5vhoFTY33ydBs-PH2fPgz1LFU8J8_wzktfed2pMSEbcErNtx53Xr2gbn49gl4bFuvf2w-13wG3qoGRog&usqp=CAc',
    isNew: false,
    isSale: false
  },
  
  
  {
    id: 26,
    name: '',
    category: 'tshirts',
    categoryName: 'Футболка',
    // FIX BY CHATGPT FILTER
    price: 39990,
    oldPrice: 28990,
    image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTV10vKbd1Eyzum0cGWkiwiJt-i1X0Tz7U2mgzwERCzQDzmo2VCin2keuzgYNEYYgYy7JduS0Rw0HuQyDZnC1rWyRPmgkuF_D7UERPtc8yURYYkwUVs-FSu&usqp=CAc',
    isNew: false,
    isSale: true
  },

 
 
  {
    id: 27,
    name: '',
    category: '',
    categoryName: 'комбо',
    // FIX BY CHATGPT FILTER
    price: 44990,
    oldPrice: null,
    image: 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRlLsoko4n4OS5yOKtRmTbNwccQSf2o9RJV3a160R3yQfA7hmXmAjlAcXnbqC-3Tf-iVmVYH4bp_wMXWX6SviaaVaH9weREHVSMJoib6vPfpe-ikIRump64Cw&usqp=CAc',
    isNew: false,
    isSale: false
  },
  
  {
    id: 28,
    name: '',
    category: '',
    categoryName: 'комбо',
    // FIX BY CHATGPT FILTER
    price: 42990,
    oldPrice: null,
    image: 'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTegCn3nsXOr05UtXGelmicQ1V_CQc933f8pqTIHFhve1JIJ6Mk0sOgpDlq4HMGHva74ScmxMYAmFfT-FIC03_w-mmCGBl8XZDK3fCset2oenA7V_806133&usqp=CAc',
    isNew: false,
    isSale: false
  },
  
  {
    id: 29,
    name: '',
    category: 'tshirts',
    categoryName: 'Футболка',
    // FIX BY CHATGPT FILTER
    price: 27990,
    oldPrice: null,
    image: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxITEhUTExIVFRUXGBgVFRcVFRUVFRcYGBgaFhUVFxUYHSggGBolGxcVITEhJSkrLi4uFx8zODMtNygtLisBCgoKDg0OGhAQFSsdHR0tLS0tKy0tLS0tLS0tLS0tKy0rLSstLS0tLS0tLS0tLS0tLS0tKy0tLSstKy0tLS03Lf/AABEIAQMAwgMBIgACEQEDEQH/xAAcAAABBQEBAQAAAAAAAAAAAAAEAAIDBQYBBwj/xABJEAABAwIDAwkEBwUGBQUBAAABAAIRAyEEEjEFQVEGEyJhcYGRobEywdHwIzNCUoKS4QcUYnKyFTRjwtLxJENTc7ODhKKjpBb/xAAZAQADAQEBAAAAAAAAAAAAAAAAAQIDBAX/xAAiEQEBAAIDAQEAAQUAAAAAAAAAAQIRAyExEkEyEyJRYXH/2gAMAwEAAhEDEQA/APSsdSblnKJGovccSRqULUpWBaGiZicwI6+vwVjTqugi8+PiFykXAbm2mNbdg/WF4fJcsbuKxu0DWOGWRqMpymAL6xFyqzkd/d2jqbMD+Bu/dcaq8rmAC6QZ3aEwPa3x1eiouS1mOAgZYF90FzdOPRV8Ms487YL6v69OxsePsNOa8xJ1VaAQILn6a84xsGDDY3KxrwQfZ6pa/WxmAq9tOPs6e0BRmT0riV2Y5bkaYOOA1MSQZDqhcIy69HvXl23WAYisBpzj4/MSvVWtdwfpIIosFsunuXmPKj+9VrEdKYIg3aDcd6vE81S5gMg6Gx7E/ZtLmsrZMAACdYFhPdCM2ZgHVXtt0ZE9fUOKrX4rNXqEezndl6wHG/Ynl4MPVziKQRezqY70yM1OdVJhKR1WToSYoTYJo2Ca2H5ymPpGOc2NM41H4hMA93CCSwAEnQC61mx8LkoNaRBPSd2uvHdYdyvj7rPl8eVOYWuhwII1BBBHaFNTXpe1dn0qjRnY10SBIuJ1g6jRZ3E8mGCcoJ/EQe6ZHktXOoaW5aHDew3shVNTZFVp6MOAMQbO+HojsLUOUBwIIkQddUqYhC4nQ9hRdOFBiAEgx2yDb8Y/qWiAkLObKN3D/EH9S0rSqoJpgDsUeL+rd2e5S/BR4gTTcOoqQAaQkoqThAtuCSA9ldSmN4O/uGp+d6lHCIOu8CfTiFC+oQYk2mJgCOzeFyjWJEXnXeb9W4Lhyk+qJj+iq19wP+2+4Wa5ONGau0x7bxcWEVaqvmXmTBNr6G1jxCoNiYcipXb/AIlS991Qu8Icr4vMv+FlPGjcw5YFyBfpEQItoqvKAR7MiMk1HGelInxVozNliYtEgRPZKpcXt2mHOawOqEHVuUMER9rfprB36rTC9aVj0fkZEnIG2zEmpGh0v2rFbY2eKuIe/MMhyxkzXhjQfavuV5iq1WqAHu6OuVtha9+PehK1CB877nyW0h27RbNpQ5jRaAQ3tgwsXhcKc5ZF2yCOBFiPFbxgyvaeBCr9v4Dm6pqtFqmp4Oj3i/bKV8Xh7pU7JfBLCrEsy71XmjBDhqCpMRVc92RglzjYBZet1hsemcRXaz/lsIe/rj2W+InuW+LVV8ndnCizLbPEu4k71cZVvhNRycmW6CxdOW9/uKFeyPJWVfghHCfAeqtIerQa65G8nwQjdmh7wDeOkd3dKtTT171LhKd3HqagKGvsZzZLLjgdfFU1aZIO7Ub1vwxVG29l840uaOmBbr6j7ktDbyPZxh9QcH/5gtO43WWoWrVx/EVp6jkUJDouVfYPYmsdr3/ou1HWISNTU32GmiSjDVxAemYIY6pTZUOIpZnsDsv7sTq0GJ50cdVMaeMbYYrDgTHSwdQ6/wDuOtH4Z4yMaZjKw23DK3WNL2XcaLmWEAlpvGgHxgd6487d054FqYPaJ1xODMRBODq2/wD02WbwWK2gzG1qLX4Yuzua5xo1QOlTZULgwVSQOk0anet20ZQAYINibSDwHCPdvWQwnR2liiLwKbmwbnNSp/BXx5XvosoMxOMxjSaVV+HIcwk8zTqtcBMQS95EG+g4qDD4cR4KOtVLq7yd3Q/L+oPiimGB4eTo+C348ehT+av4D3obFtnz8zARc6/i9YC4WX7I8hPqVYVb2EkQiMfQLqZZG6RJ1IIInhuRmHwkOHDTxCLfTBjgRB77eoCWj288rvi3itjyP2UGMFVw6bxPWGHQDhOp7RwQ+0eT7atRomDmGaNHNHtdhjQ/I1DhAhTjhqrz5NzRjmNJXWvI3zab6+Kjn3prnW7h6rRlo+q6/ePRRMFh2eiW89o9FJTFvzBA0QF+8eimwzb/AIU1gv4KWgPSEEcmuanhcJSDx/lVs7mMfW+7Vbzre8Q8fmBPYQiX1vRX/wC0jCyyjVAu1zmE9T2z6sHisyy7Wn+EeiKcP59NNaZUNQqNhSME6qJ9ryKSGq0zJsdTxSQHuDXuaJLQWsYzNJgGxBEbzaU/DMmnmeSQSdf5psCUHhnF7mzAblzC8m73AGCbERr26o7o6AuJGZsWykCCcv3QWzEdesLlzmsqWPhYhpeIJhoPEdIACSPErL0KTmY+rcEO5ol0zbmyDB4DKfBa3ngGjO0NygAtJ6QmMsWgnTjoYWRxVQ/2gLloNJljqcvOtt4J8Xuhl4lptArP4Z3DzJ9EViGR893+kqCo3m6xDh0ajQdDaRGhA4Iqow5C06t38R9k+Fu5dOPkBrHfPa5p96lO/wDF5mELh3yPngf9IRgGvf8A1T71RnB5nv8ASyeyqbWT2t9f1UrWoLZmCaS8uda1u/8ARGViFCwLtTRBIgfQrj9D2D1XG6fh+KdW0I/lHmhTrB7XaPRSsHqV1jLd66z4lBOsFu73qWj7006eCdT3IIiUyTu13fFOIXEBnOWtDNg6m/KWu8HiT4SsNhB9G3sC9K2/SzYes3jTf4wSPOF5vhD0G9kJUREWJNYpXJNSUAqYckk21PBJWMN4FdQGwd9RTMbnTBiIc90xq72hZGbTrtY0OFsoaRFpDZaQ7dAvr97rQuy6jX0qJD2kAG0iYJB0NzxUmMLcoBaScsHMCBd4cB4zZc3JLck4+Jtm4/nOmSQLtubHL0pOvAXvMdaFx1Np2g07uYZG7/mVBxvvVpgcNYGHWu1uWwixF99oVbjKWXGU930bRH/rDw9tLilmQtS7Uew12tGmVsHgZJjzKXsgbxER1Hd4iyl2hRaK+U6lrHAniOjb8sptdnRg8IXThNYyABh3gPI3ajs3qzpfPhHqFnHVi2qJ3mFf03aH54+53irA1vwKeUyn+nwUjb+CYSsCjrH1IUxMeSGrO9SlAaw2/CPen025nHhI8h8VADMAdQPddHUmwPnemZzviU5g+Cbv8AnOMeqCc1PinOK4wQq3b+NNHD1KugY3MTrYG9uyUBYh0lSQhcE+Wg7kUAkA+Lp5muB3gjuIheT4I/Rt7/6ivU9sY1tGk551AOUfeduC8S/totENZm3zcC5mIhKnJV/E+Knp0lmKW26u9rI4dL4q/wBkY01WFxAbDogGdAD71O1WWIn0XSb7+tJFkJJkNHI7Dx0c9MzrTe5vkDHkmO2NjKX1GMfA+zUAIPaWwVrMm/vSqU5C1sYRlqHKzaVAjnMNTqgWzMMGNdEypy8p1MQx9ai+jlEHM1xkl7HGIB3NV9VwwO5VmLwQzCyn4ivpct2rRxTxVouzsyhk9YJJEd4ReIb0VgqG0X0a7zRA5uYiOiYEEx2zoretyrlvstnf0jbuUfUbTjug+262V08DPvWvwzZaPns8wPzLyfHY2piazKZsHPAhtrE3njZessqBjL/O73AqonKaPNW8Dq9RHkY7kdSbA8VV7MZmJedP1+Ks3u/QdqCKo/3eqBqVJNuv58F3EVpMBT4TDRc9SYS4WjGuvxRD10fPcufD1QCYN/aVw3PgPnxSefcPenUxElAKpwVZyrpf8FXB30yPEgK0otkyq3lU/wChLPvkDw6R9B4oDMcieUQ/d2MqAks+jkQT0bNkHfli60NXbw+w3vd8B8V5zs081XfT3Oh47RY/5VomVVjllY3wwxs2k2tVdUu4kn07BuXnG0MM5pcY6OfKD1xmjwXoj3SsvyspRSiNajXT2MePeFGPd7aZTrpnalOKbagM5nOYRGmUNM63nN5K65MVOg7+afIfBVuScIDwrn/5Ux/oR/JVv1g/kPjmWk9ZXxcOd1JJFJWzZvAGrSa11CtUpEtaQA7oEkTOU2Per3B8ssbT9tlLEN3wDSqeXR8lDhuTW0DTb9DTIuxoL2hxykt0J6jeYVF+9APLXyxzSWkSDBaYIka333V22M9St1heXmFdaq2pQP8AG0ub+Zk+YCM2jtKi6i+pRqsqQLFjg6CbDTS5XnzSCbODhwK7Rw7BUDubDXCbgRbu1SuXRzDuNHgQAAIQW2cLvGqL2e9T4+nLVyz13XxTcjMPOJL36U2kj+Z3RHlmW+oOfXdazBqViuRuEdUxFRodDQ0ZhvPStHg5ejsLWNDW2A0j3rojmy9GMytAA0Gg96ExGI4an/dQOqk/PzxRuAwX2napoOwWF3lWDR8U4NhJxTJxy4feAkT6qOdO8oBzRJ7z8FI/cFxnRCkos3oCVrYCy3KavNam3cGk/mMf5fNalzrLBbSr58S8zYODR+G3qCiiM5ymp5KtOoPvQfxSPeEdRJLZJvCi5c0ppyNRfw0XMBWzMB4gFY5t+KpcPUMrm3MJzlJzeI89R5onD0xqiKzZCz/W7zqlWYKDqbpDzUY4RcQGvDt8T0gj+TNUZ3gaQ3XqJ+KWI2Q0veS4xmMAdZnUorCYZjPZbHE7/FayX1zZXrQ41UlA4FJUzdZyqe9vNlrgHOcIByWc8xIAE2KdtPkSLmm8jqPT06jfvlZvFVCHZm+00y3fcXFt91P/AGVtrH/W1KmQ7nEUqd/4GgA+C248t+p5Mfnyq7aeF/d3Q6pTng14zfk1HcEXsmq5xIJMQCJ6/krQbM/ZK1oBrVJPBnxPwUeO2bSw9Q0qcnKBN9Dr0jxgi3paY5J0rju6LwLIRGNdDD5du5R4Rhid2sTeOPzu7FU7e2k4PDaf2TJOsnguaY211ZZajQ8jGCnzgIh5IJO8gTF+okrS5/FZPkpWc9hqPABJLRHAanxnwW32bhxqdVt/ph+bqfA4TeVZWCia6B3D1S181UZnZp8E4lICFA98lMHTfxKmpMhNpU+KlAnsQHGCbqc2SAhNJTAfaGIDKbnH7LS7wE+5efYO5B3m/jqtTyvxEUHD75az/Mf6Y71k8Abjt96mg7lQyaXiqLk5Wmnk3tMeGnktRt2n0IPWsNs95p1yNzvUKMpuNMMtVrsK5Gv0VdQdvVluWLpZ/E0um7t9y4yiiazeme5SspLfHxy59ZULzIXEbzQ4JJoeabGqEYqhUFZ1TLVYTMxZwP2td+5fQ7GrxjZnJpwe2BEEFencoMS9uDc5lj0WuO8NcQ1xHXcDvW0mp2jL+6yQXtjazKDY9qoR0GjyceA9VgBs193GS4yXFxBJJuTbibojCdGA0AACSTO4GwHD4BTtqSyrUJJc0ANAIAvN8pF9y58s7k7MOOYTv1XYWQYJIBlpOuWbTfddFbT2GNYEfO9Bux1M1DTaXAwbTMkQIgaXuucquUb8PhadNrQajnQHG4DGkEg9ejewyjDe9J5Z1uLvY9PKAAIG5anCuIWZ5K7Uo4qmHUzce00+0w31Hcb71qcO1OSyot3BTD89inBgeCYxnw+fRIsnzPwVIMdULjZT0aMKSjRAUwgJyEaGT2KWwTC+VwBMOzKa8qQMXHU0ExHLzEdKlT6i895yj/MqTCuVxy/pgVKTuLXN/KWkf1lUOHd6pUL3at2nxHgsNXpfShbPGOlgWYq0/pAVKh2Cq7t4sryiZCzlbow8dh9x+eKvsBUkLLKarpwu4DxLOn2hTsC7j6cQ7rjvTWvCvDxjy/yOCSg51JUzaSjs8Zk7lNLMHVgTIa2+4OcGk+axG0P2oua0GnhAXkXLqh5sdgaJPZI1WZ//ALrFYmqGYmoOadbm2NDKYMy1x1cb8SY1XTnyY3Hpjhx5fU+mtH1QJFwRPZdD43HBrKrJOYmMsdIQZm0hveZFrBS4MZmmm49L7PuMbwh6u0K9VwomjRs5jXvbke8BxgEaRrMRFrrj449Dmtim2Z0qpqNZlygHM4l2pggAAAak6HQqDlviKL6VMNqTVY9wez7QDhJJ6gQAO1XOF2fWNRzc9JgaTzgb7ctbJAAGth2Zl59i6meo90zmc4+JMLaY7u3NctTTuz8bUovFSk8seNHN69QQbEdRsvQNj/tTe0gYmgHD79Lou76bjB7iOxecgJy0s2zlfROwuVGExUCjXaXfcd0KgtJ6DrntEiyvmhfLVOoWkOa4tIuC0kEdhGiv9nctto0wMuLqn+fLU/8AICouB/T6JgpwavGMD+1vGNtUpUattYdTdPEkEjyCPZ+2WoNcEw9lZwv3sKPmnt641qkAXkh/bK7dghp/1t/5FBX/AGwVyOhh6bf5i5/oWo0W3sJKgxWIbTaXvcGtFyTYLwzaH7TNoVNKvNj/AA2Mb5mT5qgbtapUrU31aj3kO1qPc6JtvNhfRPQ29D2/tn95rSBFNvRYDrBIlxHE8OoISgb/AD87lXUn3PzvHwRmGf0lJrzE+wPncqIjpq5xL+gFQ16sOUmOawEFp0Ij9U7Ytc6HUGCq042CVFg9otNUwdwJ7fmFGc3GnFlqtdj/AKsnqnwuspjNuMZvk8ArHanKrD0aZa9+d8exTAcRPEzDe8rzN9XPdoIHWZjvRhLo+WzbTHlT/APFJZfJ1rqvTFLSxYflaPaMwO6de4qers5sS4+HxVXsb69nf/QVocSn8SeKudq+5O41pim8mbZXb/8AdEOoE1xVpOqUy5xn6SpTdNzoGWaCY33us1R0RNfbNe0uDosMwBiyXzruKuf1JL+LTC0qeF56s8lwyuc32gQ7I7Iwvcel08jZibWF159TFla7d2hVqNYHvJbJIaIDQbCQ0QJVYtMWWWvwl1cSVpJ2ifS0CiqmxU4SBLiS6gOhdTVwt60A1zpKcHFdDQuOQGwo49pgz1o7C4gSLrGTwRFKqeJWe1vQsZjBkEkARxWU2htZsnLfr3KvxFVzgJJMcSgqrwNT8VJu18U92pPuQlXFvpkOaTreNY4dWiTqkroCrRbabYPJ6jVzVHl2Q6U9IJuQSNRMxEWR+O5P0Q3Kynl62gzbS5Wc2Ztzmei50ArbYDaFOowEOB71ln9bdHH8WMoeTzvveQ+KS10jqSU/eS/6WLzDk82a46g7+mFpMVTWc5O/X/hd6gLS1iumuOIKQTKzLKanCZXF0jU20jdo7fd8EKpton6TsA+KhVTxNJJIpKiMq6IkIepopwUg4F1canQgEEoXUkBzKocQYB47lOhMUgLhjAWhwuCAmc6Br4KtwFchhZNsx9BKIa3hdZ2LFVMST1diCeiG6KF7TcifVBGNKbiHmLLrH2hMrCUwGrOJMlNo4mpTMseW9ht4aIqnTT+ZCFaR/wBu4r7/AJBJLmAkjo95f5d2XiObqF0TYi2tyPgtM2uHgEGVkaIufneiadZzTLTB+bFFQ01NJ2qDwG0Q6xseHwRbnINn8cfpXdo9AoxqnYg/SO7SuN1VJde2Uw21UqThNkyQuUoKhA1HD0UjCgJE5MldBQDklyVxAOUFenKmCTwgIOahjXR9pwJ8IHqmtqK52MbPab6GD12PuQ+L2ePs29P0U1UDsxO4rlVpIlt+reoa1BzNRbju8VGx5Gikz2yLQQeB+Ce1S0sWDZ7ZA+Y4juhTOot1Yej1mfP4pWnIg5tQ57ouoLKudqg6nk9S6mZUk0oKGpUjkzCiZT3BFBNKPwe0CLPuNx3j4hVyU9aAIr+26NJnxuusChpqdiuJrq6EkiEyNcEKTld1HX4oohD16cmBqbeKAIaU4FTbSwnM1Mo9kgFs+Bv2yoEjOShNlOBTIoSK6kgCNlvioOsEe8eiMrlVlA9NkfeHqrHFlTkqItpfUntHqqmjSzODePuEq0xg+hd+H1CrsC/6RgAklwaANSXGAPNI3MRh304zN1Eg7iJLZ8QfBRsqLXV2A1X72tikDqCGjKT3kT+JAu2AKmZzegBqYloO4Ru36KbTimbiONxvSfQDvZMHgd/Z8lcxWAqU9WyBaRdvz2qIVO70/RBnfu7ur8zfikufvB4nxKSNlpFhN/cpomyhwm/uU6WXqp4icxMIU6gcUSlYfSRFNDUUQ1axnT0iEkkycKfgqWarTb/ECewGT5AphVhydjnr65THiPdKV8OLXlBg89PMBdsnu+0Pf3LLtK3rAsRi6WWo9n3XEDs1b5EKcL+KyRrqa0pytByS4CuoCTCuh7T/ABD1Vli26qqBV1iR7vipyVANf6ip2DyIQ3JRk4gVCBFFj619MzRFP/7HMReIB5mp/Ifiu8nKOXD1H/8AVeKY/lpAPf4ufS/IpgWeHpw3zVhgHHI9s2kEzuQ9QQkx2SHF0hwggads8QVNVBGzMGHl4JLpgSIJESTbhEyqB/J1zy9wIYwEhsiSY3xwV1g8aGZwARMm50MCHW3W81d/u3/D0yLDLJJHcR1lK3UX7XnJ2LV6vE/BJaBxEnTxKSW6NMfhNCpiFBhjYqWU8vSnjhcmErlWoBqh31+CcgtFUUQ3RB4Qo1osFrGVJpTiuLgTJ0qz5N4aajn7g2O936A+KrFqth0A2iDvcS4+gHgFOV6VjOx7VleVjMuIDtz2Ce0WPllWrpFVPLDDB1FtTex3k8hvrlUY+qy8ZldUVB25SrVm6E8JgTggOq+yyxp/hCoVpMC0Gkzs98KcjgKrSmlV/wC2/wAgVVYPHO5sUw6AJgHS5kkHUblp2UgadT/t1P6T71h6YkhKG2Wz8YKrYNngdIcRvc31XKrSWmNw13a+9VGNwD8PUyh1x0mHiDpI3HXwRtDbNmipExGYdc2I6veoqoHrudTiRPC9vKxWi2Ptc1MGGEdNr3Sd8GC3uuT3lBYkNrU5tIN4tbUJr/orACIg/PH4qNtNA31hJtvSXM1Pj6riWjZnD6d6dWdAMJJLS/yZ/gElOaFxJaM6Kwu9Hs0HYkkmCCRXEkyIrV7FP/D0+w/1FdSUZ+LxHU9UJyp/ulT8H/kakkonqqw43IkriS2ZOhSNSSSM6Fodl/Ut/F/UUkkr4IsaY6NT+R/oV51Q+z3JJJQ11jzL73mZJ137+4Jrfab1gg9dkklP4pGyq5lUBpgSLa+q1OMaCL77pJKL60xVIpjgkkkpN//Z',
    isNew: true,
    isSale: false
  },


  
  {
    id: 30,
    name: '',
    category: 'tshirts',
    categoryName: '',
    // FIX BY CHATGPT FILTER
    price: 29990,
    oldPrice: 19990,
    image: 'data:image/jpeg;base64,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',
    isNew: false,
    isSale: true
  },
 
  {
    id: 31,
    name: '',
    category: 'tshirts',
    categoryName: 'Футболка ОРИГ',
    // FIX BY CHATGPT FILTER
    price: 39990,
    oldPrice: 509990,
    image: 'https://cdn-images.farfetch-contents.com/32/63/30/50/32633050_62939217_1000.jpg',
    isNew: false,
    isSale: true
  },
  
{
    id: 32,
    name: '',
    category: 'tshirts',
    categoryName: 'Футболка',
    // FIX BY CHATGPT FILTER
    price: 15990,
    oldPrice: 17990,
    image: 'https://ir.ozone.ru/s3/multimedia-1-3/c400/10503609375.jpg',
    isNew: false,
    isSale: true
  },
  
  
  
  // акксеуааар
  {
    id:33,
    name: '',
    category: 'accessories',
    categoryName: 'часы',
    // FIX BY CHATGPT FILTER
    price: 1111990,
    oldPrice: null,
    image: 'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTAfFlfGnZi3N-ASZmyWeYRYA2bum2ipKaOXZFWU43LOseu1IA10X1ToNgbVqSyzy46yoWldWw2YwRv4nPfMOnBwvKSnLmbNT59nQDu07prfjrkdHD74CBHdQn2TwcY2xG_EnUwCbZW&usqp=CAc',
     isNew: false,
    isSale: true
  },
 
  


{
    id:34,
    name: '',
    category: 'accessories',
    categoryName: 'часы',
    // FIX BY CHATGPT FILTER
    price: 1022990,
    oldPrice: null,
    image: 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSc5mVSSc0CoafghmzO0f_PBa4o3vc0cIXW_YpqTjI7y62P41k-MVTrPX7CczWWhM-AN89PS4uHX9R_MQLJ3--69-dQHINIXCBtaCFIxp2ex7JPSahy10Ftr9AoQN1KDDbBvqPO0uZu&usqp=CAc',
     isNew: false,
    isSale: true
  },
 

{
    id:35,
    name: '',
    category: 'accessories',
    categoryName: 'часы',
    // FIX BY CHATGPT FILTER
    price: 1231990,
    oldPrice: null,
    image: 'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQLY9HreLX1i6omw3x7ESQzyLUiOGdiKW3WXnLMSzyqBMvAGg0OMgccJ7_NCdcjG_45ACIIh6kRJlrjNMO2QdnekUwPuOWzwJ7t2YJ7Nyqp6FbrXvWkj_ez4Au1LRKbuQb3QSaaQScl&usqp=CAc',
     isNew: false,
    isSale: true
  },
 
  
  
  {
    id: 36,
    name: '',
    category: 'tshirts',
    categoryName: 'Футболка',
    // FIX BY CHATGPT FILTER
    price: 14990,
    oldPrice: 24990,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSq3kpryOm_pUoY_N_6l8kFfUMhOttc9xZ8Fw&s',
    isNew: false,
    isSale: true
  }



// кепка



];




// Cart State
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
let recentlyViewed = JSON.parse(localStorage.getItem('recentlyViewed')) || [];

// Pagination State
const PRODUCTS_PER_PAGE = 8;
let currentPage = 1;
let currentFilter = 'all';
const MAX_RECENT = 6;

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const cartBtn = document.getElementById('cartBtn');
const cartCount = document.getElementById('cartCount');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const cartClose = document.getElementById('cartClose');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartFooter = document.getElementById('cartFooter');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');
const filterBtns = document.querySelectorAll('.filter-btn');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');
const newsletterForm = document.getElementById('newsletterForm');

// New DOM Elements
const favoritesCount = document.getElementById('favoritesCount');
const favoritesBtn = document.getElementById('favoritesBtn');
const favoritesSidebar = document.getElementById('favoritesSidebar');
const favoritesOverlay = document.getElementById('favoritesOverlay');
const favoritesClose = document.getElementById('favoritesClose');
const favoritesItems = document.getElementById('favoritesItems');
const searchBtn = document.getElementById('searchBtn');
const searchBar = document.getElementById('searchBar');
const searchClose = document.getElementById('searchClose');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
const recentlyViewedSection = document.getElementById('recentlyViewed');
const recentlyViewedGrid = document.getElementById('recentlyViewedGrid');
const modalOverlay = document.getElementById('modalOverlay');
const productModal = document.getElementById('productModal');
const modalClose = document.getElementById('modalClose');
const modalContent = document.getElementById('modalContent');

// Auth DOM Elements
const accountBtn = document.getElementById('accountBtn');
const authModal = document.getElementById('authModal');
const authOverlay = document.getElementById('authOverlay');
const authClose = document.getElementById('authClose');
const tabLogin = document.getElementById('tabLogin');
const tabRegister = document.getElementById('tabRegister');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const authProfile = document.getElementById('authProfile');
const authTabs = document.querySelector('.auth-tabs');

// Auth State
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  renderProducts('all');
  updateCartUI();
  updateFavoritesCount();
  renderRecentlyViewed();
  
  // Mobile menu toggle
  mobileMenuBtn.addEventListener('click', () => {
    mobileNav.classList.toggle('active');
  });

  // Close mobile menu on link click
  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('active');
    });
  });

  // Cart toggle
  cartBtn.addEventListener('click', openCart);
  cartClose.addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', closeCart);

  // Favorites toggle
  favoritesBtn.addEventListener('click', openFavorites);
  favoritesClose.addEventListener('click', closeFavorites);
  favoritesOverlay.addEventListener('click', closeFavorites);

  // Search toggle
  searchBtn.addEventListener('click', openSearch);
  searchClose.addEventListener('click', closeSearch);
  searchInput.addEventListener('input', (e) => renderSearchResults(e.target.value));

  // Modal close
  modalClose.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', closeModal);

  // Auth
  updateAuthUI();
  accountBtn.addEventListener('click', openAuth);
  authClose.addEventListener('click', closeAuth);
  authOverlay.addEventListener('click', closeAuth);
  tabLogin.addEventListener('click', () => switchAuthTab('login'));
  tabRegister.addEventListener('click', () => switchAuthTab('register'));
  loginForm.addEventListener('submit', handleLogin);
  registerForm.addEventListener('submit', handleRegister);
  document.getElementById('logoutBtn').addEventListener('click', handleLogout);

  // Filter buttons
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProducts(btn.dataset.filter);
    });
  });

  // Category cards
  document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      const category = card.dataset.category;
      filterBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === category);
      });
      renderProducts(category);
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Newsletter form
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = e.target.querySelector('input').value;
    showToast('Спасибо за подписку!');
    e.target.reset();
  });
});

// Render Products with Pagination
function renderProducts(filter, resetPage = true) {
  if (resetPage) {
    currentPage = 1;
  }
  currentFilter = filter;
  
  const filteredProducts = filter === 'all' 
    ? products 
    : products.filter(p => p.category === filter);

  const totalProducts = filteredProducts.length;
  const productsToShow = filteredProducts.slice(0, currentPage * PRODUCTS_PER_PAGE);
  const hasMore = productsToShow.length < totalProducts;

  if (totalProducts === 0) {
    productsGrid.innerHTML = '<p class="products-empty">Товары не найдены</p>';
    updateLoadMoreButton(false, 0, 0);
    return;
  }

  productsGrid.innerHTML = productsToShow.map(product => `
    <article class="product-card">
      <div class="product-image" onclick="openProductModal(${product.id})">
        <img src="${product.image}" alt="${product.name}" class="product-img">
        <div class="product-badges">
          ${product.isNew ? '<span class="badge badge-new">Новинка</span>' : ''}
          ${product.isSale ? '<span class="badge badge-sale">Скидка</span>' : ''}
        </div>
        <button 
          class="product-favorite ${favorites.includes(product.id) ? 'active' : ''}" 
          onclick="event.stopPropagation(); toggleFavorite(${product.id})"
          aria-label="Добавить в избранное"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="${favorites.includes(product.id) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
          </svg>
        </button>
      </div>
      <div class="product-info">
        <span class="product-category">${product.categoryName}</span>
        <h3 class="product-name" onclick="openProductModal(${product.id})" style="cursor:pointer">${product.name}</h3>
        <div class="product-price">
          <span class="price-current">${formatPrice(product.price)}</span>
          ${product.oldPrice ? `<span class="price-old">${formatPrice(product.oldPrice)}</span>` : ''}
        </div>
        <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
          В корзину
        </button>
      </div>
    </article>
  `).join('');

  // Add or remove "Load More" button
  updateLoadMoreButton(hasMore, productsToShow.length, totalProducts);
}

// Update Load More Button
function updateLoadMoreButton(hasMore, shown, total) {
  let loadMoreContainer = document.getElementById('loadMoreContainer');
  
  if (!loadMoreContainer) {
    loadMoreContainer = document.createElement('div');
    loadMoreContainer.id = 'loadMoreContainer';
    loadMoreContainer.className = 'load-more-container';
    productsGrid.parentNode.appendChild(loadMoreContainer);
  }

  if (hasMore) {
    loadMoreContainer.innerHTML = `
      <button class="btn btn-secondary load-more-btn" onclick="loadMoreProducts()">
        Показать еще
        <span class="load-more-count">(показано ${shown} из ${total})</span>
      </button>
    `;
  } else {
    loadMoreContainer.innerHTML = total > 0 ? `
      <p class="all-products-shown">Показаны все товары (${total})</p>
    ` : '';
  }
}

// Load More Products
function loadMoreProducts() {
  currentPage++;
  renderProducts(currentFilter, false);
}

// Format Price in Tenge
function formatPrice(price) {
  return new Intl.NumberFormat('kk-KZ', {
    style: 'currency',
    currency: 'KZT',
    minimumFractionDigits: 0
  }).format(price);
}

// Add to Cart
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart();
  updateCartUI();
  showToast('Товар добавлен в корзину');
}

// Add to Cart from Favorites (also removes from favorites)
function addToCartFromFavorites(productId) {
  const product = products.find(p => p.id === productId);
  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart();
  updateCartUI();

  // Remove from favorites
  const index = favorites.indexOf(productId);
  if (index > -1) {
    favorites.splice(index, 1);
    localStorage.setItem('favorites', JSON.stringify(favorites));
    updateFavoritesCount();
    renderFavoritesUI();
    renderProducts(currentFilter, false);
  }

  showToast('Товар добавлен в корзину');
}
function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartUI();
}

// Update Quantity
function updateQuantity(productId, delta) {
  const item = cart.find(item => item.id === productId);
  if (item) {
    item.quantity += delta;
    if (item.quantity <= 0) {
      removeFromCart(productId);
    } else {
      saveCart();
      updateCartUI();
    }
  }
}

// Toggle Favorite
function toggleFavorite(productId) {
  const index = favorites.indexOf(productId);
  if (index > -1) {
    favorites.splice(index, 1);
    showToast('Удалено из избранного');
  } else {
    favorites.push(productId);
    showToast('Добавлено в избранное');
  }
  localStorage.setItem('favorites', JSON.stringify(favorites));
  updateFavoritesCount();
  renderFavoritesUI();
  renderProducts(currentFilter, false);
  // Update modal heart if open
  const modalFav = document.querySelector('.modal-fav-btn');
  if (modalFav && Number(modalFav.dataset.id) === productId) {
    modalFav.classList.toggle('active', favorites.includes(productId));
  }
}

// Update Favorites Count Badge
function updateFavoritesCount() {
  favoritesCount.textContent = favorites.length;
  favoritesCount.style.display = favorites.length > 0 ? 'flex' : 'none';
}

// Open / Close Favorites Sidebar
function openFavorites() {
  renderFavoritesUI();
  favoritesSidebar.classList.add('active');
  favoritesOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeFavorites() {
  favoritesSidebar.classList.remove('active');
  favoritesOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

// Render Favorites Sidebar
function renderFavoritesUI() {
  if (favorites.length === 0) {
    favoritesItems.innerHTML = `
      <div class="cart-empty">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
        </svg>
        <p>В избранном пусто</p>
      </div>
    `;
    return;
  }

  const favProducts = favorites.map(id => products.find(p => p.id === id)).filter(Boolean);
  favoritesItems.innerHTML = favProducts.map(item => `
    <div class="cart-item">
      <div class="cart-item-image" onclick="openProductModal(${item.id})" style="cursor:pointer">
        <img src="${item.image}" alt="${item.name}">
      </div>
      <div class="cart-item-info">
        <h4 class="cart-item-name">${item.name}</h4>
        <p class="cart-item-price">${formatPrice(item.price)}</p>
        <div class="cart-item-actions">
          <button class="add-to-cart-btn" style="padding:0.4rem 0.75rem;font-size:0.75rem" onclick="addToCartFromFavorites(${item.id})">В корзину</button>
          <button class="cart-item-remove" onclick="toggleFavorite(${item.id})" aria-label="Удалить">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M3 6h18"></path>
              <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
              <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

// Search
function openSearch() {
  searchBar.classList.add('active');
  searchInput.focus();
}

function closeSearch() {
  searchBar.classList.remove('active');
  searchInput.value = '';
  searchResults.innerHTML = '';
}

function renderSearchResults(query) {
  const q = query.trim().toLowerCase();
  if (!q) {
    searchResults.innerHTML = '';
    return;
  }
  const matches = products.filter(p =>
    p.name.toLowerCase().includes(q) || p.categoryName.toLowerCase().includes(q)
  );
  if (matches.length === 0) {
    searchResults.innerHTML = '<p class="search-empty">Ничего не найдено</p>';
    return;
  }
  searchResults.innerHTML = matches.map(p => `
    <div class="search-result-item" onclick="openProductModal(${p.id}); closeSearch();">
      <img src="${p.image}" alt="${p.name}">
      <div class="search-result-info">
        <div class="search-result-name">${p.name}</div>
        <div class="search-result-category">${p.categoryName}</div>
      </div>
      <div class="search-result-price">${formatPrice(p.price)}</div>
    </div>
  `).join('');
}

// Product Modal & Recently Viewed
function openProductModal(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  addToRecentlyViewed(productId);

  modalContent.innerHTML = `
    <div class="modal-image">
      <img src="${product.image}" alt="${product.name}">
    </div>
    <div class="modal-details">
      <span class="modal-category">${product.categoryName}</span>
      <h2 class="modal-name">${product.name}</h2>
      <div class="modal-price">
        <span class="modal-price-current">${formatPrice(product.price)}</span>
        ${product.oldPrice ? `<span class="modal-price-old">${formatPrice(product.oldPrice)}</span>` : ''}
      </div>
      <p class="modal-description">Качественная мебель из категории «${product.categoryName}». Идеально подойдёт для создания уютного и стильного интерьера вашего дома. Долговечные материалы и продуманный дизайн.</p>
      <div class="modal-actions">
        <button class="btn btn-primary" style="flex:1" onclick="addToCart(${product.id})">В корзину</button>
        <button class="modal-fav-btn ${favorites.includes(product.id) ? 'active' : ''}" data-id="${product.id}" onclick="toggleFavorite(${product.id})" aria-label="В избранное">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="${favorites.includes(product.id) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
          </svg>
        </button>
      </div>
    </div>
  `;
  modalOverlay.classList.add('active');
  productModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalOverlay.classList.remove('active');
  productModal.classList.remove('active');
  document.body.style.overflow = '';
}

// ===== Auth =====
function openAuth() {
  authModal.classList.add('active');
  authOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeAuth() {
  authModal.classList.remove('active');
  authOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

function switchAuthTab(tab) {
  if (tab === 'login') {
    tabLogin.classList.add('active');
    tabRegister.classList.remove('active');
    loginForm.classList.add('active');
    registerForm.classList.remove('active');
  } else {
    tabRegister.classList.add('active');
    tabLogin.classList.remove('active');
    registerForm.classList.add('active');
    loginForm.classList.remove('active');
  }
}

function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const password = document.getElementById('regPassword').value;

  const users = JSON.parse(localStorage.getItem('users')) || [];
  if (users.some(u => u.email === email)) {
    showToast('Пользователь с таким email уже существует');
    return;
  }

  const user = { name, email, password };
  users.push(user);
  localStorage.setItem('users', JSON.stringify(users));

  currentUser = { name, email };
  localStorage.setItem('currentUser', JSON.stringify(currentUser));

  registerForm.reset();
  updateAuthUI();
  showToast('Аккаунт успешно создан!');
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;

  const users = JSON.parse(localStorage.getItem('users')) || [];
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    showToast('Неверный email или пароль');
    return;
  }

  currentUser = { name: user.name, email: user.email };
  localStorage.setItem('currentUser', JSON.stringify(currentUser));

  loginForm.reset();
  updateAuthUI();
  showToast('Вы вошли в аккаунт');
}

function handleLogout() {
  currentUser = null;
  localStorage.removeItem('currentUser');
  switchAuthTab('login');
  updateAuthUI();
  showToast('Вы вышли из аккаунта');
}

function updateAuthUI() {
  if (currentUser) {
    // Show profile view
    authTabs.style.display = 'none';
    loginForm.classList.remove('active');
    registerForm.classList.remove('active');
    authProfile.classList.add('active');
    document.getElementById('authProfileName').textContent = currentUser.name;
    document.getElementById('authProfileEmail').textContent = currentUser.email;
    document.getElementById('authAvatar').textContent = currentUser.name.charAt(0);
    accountBtn.classList.add('logged-in');
  } else {
    authTabs.style.display = 'flex';
    authProfile.classList.remove('active');
    switchAuthTab('login');
    accountBtn.classList.remove('logged-in');
  }
}

function addToRecentlyViewed(productId) {
  // Remove if already exists, then add to front
  recentlyViewed = recentlyViewed.filter(id => id !== productId);
  recentlyViewed.unshift(productId);
  if (recentlyViewed.length > MAX_RECENT) {
    recentlyViewed = recentlyViewed.slice(0, MAX_RECENT);
  }
  localStorage.setItem('recentlyViewed', JSON.stringify(recentlyViewed));
  renderRecentlyViewed();
}

function renderRecentlyViewed() {
  const recentProducts = recentlyViewed.map(id => products.find(p => p.id === id)).filter(Boolean);
  if (recentProducts.length === 0) {
    recentlyViewedSection.style.display = 'none';
    return;
  }
  recentlyViewedSection.style.display = 'block';
  recentlyViewedGrid.innerHTML = recentProducts.map(p => `
    <div class="recent-card" onclick="openProductModal(${p.id})">
      <img src="${p.image}" alt="${p.name}">
      <div class="recent-card-info">
        <div class="recent-card-name">${p.name}</div>
        <div class="recent-card-price">${formatPrice(p.price)}</div>
      </div>
    </div>
  `).join('');
}

// Save Cart to LocalStorage
function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

// Update Cart UI
function updateCartUI() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  cartCount.textContent = totalItems;
  cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
  cartTotal.textContent = formatPrice(totalPrice);

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="cart-empty">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <circle cx="8" cy="21" r="1"></circle>
          <circle cx="19" cy="21" r="1"></circle>
          <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>
        </svg>
        <p>Корзина пуста</p>
      </div>
    `;
    cartFooter.style.display = 'none';
  } else {
    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-image">
          <img src="${item.image}" alt="${item.name}">
        </div>
        <div class="cart-item-info">
          <h4 class="cart-item-name">${item.name}</h4>
          <p class="cart-item-price">${formatPrice(item.price)}</p>
          <div class="cart-item-actions">
            <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
            <span class="cart-item-quantity">${item.quantity}</span>
            <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})" aria-label="Удалить">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M3 6h18"></path>
                <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    `).join('');
    cartFooter.style.display = 'block';
  }
}

// Open Cart
function openCart() {
  cartSidebar.classList.add('active');
  cartOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

// Close Cart
function closeCart() {
  cartSidebar.classList.remove('active');
  cartOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

// Show Toast
function showToast(message) {
  toastMessage.textContent = message;
  toast.classList.add('active');
  setTimeout(() => {
    toast.classList.remove('active');
  }, 3000);
}

// Close cart on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeCart();
    closeFavorites();
    closeSearch();
    closeModal();
    closeAuth();
    mobileNav.classList.remove('active');
  }
});
document.getElementById('checkoutBtn').addEventListener('click', function () {
    document.getElementById('orderModal').style.display = 'flex';
});

function closeOrderModal() {
    document.getElementById('orderModal').style.display = 'none';
}