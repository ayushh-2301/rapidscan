module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/@prisma/client [external] (@prisma/client, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("@prisma/client", () => require("@prisma/client"));

module.exports = mod;
}),
"[project]/Desktop/Attendance_system/lib/prisma.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/@prisma/client [external] (@prisma/client, cjs)");
;
const prismaClientSingleton = ()=>{
    return new __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$29$__["PrismaClient"]();
};
const globalForPrisma = globalThis;
const prisma = globalForPrisma.prisma ?? prismaClientSingleton();
const __TURBOPACK__default__export__ = prisma;
if ("TURBOPACK compile-time truthy", 1) globalForPrisma.prisma = prisma;
}),
"[project]/Desktop/Attendance_system/app/api/attendance/mark/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Attendance_system$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Attendance_system/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Attendance_system$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Attendance_system/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Attendance_system$2f$node_modules$2f$date$2d$fns$2f$startOfDay$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Attendance_system/node_modules/date-fns/startOfDay.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Attendance_system$2f$node_modules$2f$date$2d$fns$2f$endOfDay$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Attendance_system/node_modules/date-fns/endOfDay.js [app-route] (ecmascript)");
;
;
;
// Helper function to extract IP address
function getClientIp(request) {
    const forwarded = request.headers.get('x-forwarded-for');
    const realIp = request.headers.get('x-real-ip');
    if (forwarded) {
        return forwarded.split(',')[0].trim();
    }
    if (realIp) {
        return realIp;
    }
    return 'unknown';
}
// Helper function to create device fingerprint
function getDeviceFingerprint(request) {
    const userAgent = request.headers.get('user-agent') || '';
    const acceptLanguage = request.headers.get('accept-language') || '';
    // Create a simple fingerprint from User-Agent and language
    // In production, you might want to use a more sophisticated fingerprinting library
    return `${userAgent}|${acceptLanguage}`;
}
async function POST(request) {
    try {
        const { studentId, token } = await request.json();
        if (!studentId || !token) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Attendance_system$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Missing data'
            }, {
                status: 400
            });
        }
        // Token format: "classId:timestamp"
        const [classId, timestampStr] = token.split(':');
        const timestamp = parseInt(timestampStr);
        if (!classId || isNaN(timestamp)) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Attendance_system$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Invalid QR code'
            }, {
                status: 400
            });
        }
        // Validate timestamp (allow 60 seconds drift/delay)
        const now = Date.now();
        if (Math.abs(now - timestamp) > 60000) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Attendance_system$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'QR code expired'
            }, {
                status: 400
            });
        }
        // Extract IP and fingerprint
        const ipAddress = getClientIp(request);
        const fingerprint = getDeviceFingerprint(request);
        // Check for recent attempts from same device (within 20 minutes)
        const twentyMinutesAgo = new Date(Date.now() - 20 * 60 * 1000);
        const recentAttempt = await __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Attendance_system$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].attendanceAttempt.findFirst({
            where: {
                ipAddress,
                fingerprint,
                timestamp: {
                    gte: twentyMinutesAgo
                },
                success: true
            },
            orderBy: {
                timestamp: 'desc'
            }
        });
        if (recentAttempt) {
            const timeLeft = Math.ceil((recentAttempt.timestamp.getTime() + 20 * 60 * 1000 - Date.now()) / 60000);
            // Log failed attempt
            await __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Attendance_system$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].attendanceAttempt.create({
                data: {
                    ipAddress,
                    fingerprint,
                    studentId,
                    classId,
                    success: false
                }
            });
            return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Attendance_system$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: `Device blocked. Another student marked attendance from this device recently. Wait ${timeLeft} minutes.`
            }, {
                status: 429
            });
        }
        // Verify student belongs to class
        const student = await __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Attendance_system$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].student.findUnique({
            where: {
                id: studentId
            }
        });
        if (!student || student.classId !== classId) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Attendance_system$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Student does not belong to this class'
            }, {
                status: 403
            });
        }
        // Check if already marked today
        const todayStart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Attendance_system$2f$node_modules$2f$date$2d$fns$2f$startOfDay$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["startOfDay"])(new Date());
        const todayEnd = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Attendance_system$2f$node_modules$2f$date$2d$fns$2f$endOfDay$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["endOfDay"])(new Date());
        const existingAttendance = await __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Attendance_system$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].attendance.findFirst({
            where: {
                studentId,
                classId,
                date: {
                    gte: todayStart,
                    lte: todayEnd
                }
            }
        });
        if (existingAttendance) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Attendance_system$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Attendance already marked for today'
            }, {
                status: 400
            });
        }
        // Mark attendance and log successful attempt
        const [attendance] = await __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Attendance_system$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].$transaction([
            __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Attendance_system$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].attendance.create({
                data: {
                    studentId,
                    classId
                }
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Attendance_system$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].attendanceAttempt.create({
                data: {
                    ipAddress,
                    fingerprint,
                    studentId,
                    classId,
                    success: true
                }
            })
        ]);
        return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Attendance_system$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            attendance
        });
    } catch (error) {
        console.error('Mark attendance error:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Attendance_system$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Internal server error'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__952beb6f._.js.map