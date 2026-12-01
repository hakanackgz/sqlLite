const getInitials = (name:string,surname:string) => {
    const first=name?.split(' ')?.map(word => word[0]?.toUpperCase())
    const second=surname?.split(' ')?.map(word => word[0]?.toUpperCase())
  return first+second

};

const getFullName = (name:string,surname:string) => {
  return `${name} ${surname}`

};
const colors = [
  '#ffce7d',
  '#be9eff',
  '#e7f19a',
  '#06d9fe',
  '#845EC2',
  '#FF9671',
  '#00C9A7',
];

const getColorByIndex = (index: number) => {
  return colors[index % colors.length];
};
export {getInitials,getFullName,getColorByIndex}