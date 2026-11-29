export const demoPets = [
  { id: "demo-milo", demoProfileId: "milo", name: "Milo", animal: "Dog", breed: "Border Collie Mix", age: 3, gender: "Male", path: "Adoption", shelter: { name: "SPCA" } },
  { id: "demo-luna", demoProfileId: "luna", name: "Luna", animal: "Cat", breed: "Domestic Shorthair", age: 2, gender: "Female", path: "Adoption", shelter: { name: "SPCA" } },
  { id: "demo-bear", demoProfileId: "bear", name: "Bear", animal: "Dog", breed: "Corgi Mix", age: 5, gender: "Male", path: "Foster", shelter: { name: "SPCA" } },
  { id: "demo-cleo", demoProfileId: "cleo", name: "Cleo", animal: "Cat", breed: "Calico", age: 4, gender: "Female", path: "Adoption", shelter: { name: "SPCA" } },
  { id: "demo-genesis", demoProfileId: "genesis", name: "Genesis", animal: "Dog", breed: "Labrador Retriever Mix", age: 5, gender: "Female", path: "Adoption", shelter: { name: "SPCA" } },
];

export function getDemoPet(id) {
  return demoPets.find((pet) => pet.id === id);
}
