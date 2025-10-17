


function parsId(param: string ): number |undefined {
  const id = Number(param);
  return Number.isNaN(id) ? undefined : id;
}

export { parsId } ;