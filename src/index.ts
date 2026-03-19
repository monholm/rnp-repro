import {
  check,
  PERMISSIONS,
  request,
  type PermissionStatus,
} from "react-native-permissions";

export async function requestIOSBluetoothPermission(): Promise<PermissionStatus> {
  let result = await check(PERMISSIONS.IOS.BLUETOOTH);
  if (result === "denied") {
    result = await request(PERMISSIONS.IOS.BLUETOOTH);
  }
  return result;
}
