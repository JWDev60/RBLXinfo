export function validateGroupId(id: string): asserts id is string {
  if (!id || isNaN(Number(id))) {
    throw new Error("Invalid Group ID");
  }
}

export function validateUserId(id: string): asserts id is string {
  if (!id || isNaN(Number(id))) {
    throw new Error("Invalid User ID");
  }
}